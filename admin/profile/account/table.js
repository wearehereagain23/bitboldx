import { supabase, USERID, fmt, cleanNum, showSpinner, hideSpinner } from './app.js';

// HELPER: Fixes the "incomplete date" issue by showing full date and time
const formatFullDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
};

async function renderAll() {
    const cache = JSON.parse(localStorage.getItem("user_cache") || "{}");
    const cur = cache.currency || "$";

    // 1. TRADING HISTORY (cvcx)
    const { data: trade } = await supabase.from('trade').select('*').eq('uuid', USERID).order('created_at', { ascending: false });
    const tradeBody = document.getElementById('cvcx');
    if (tradeBody) {
        tradeBody.innerHTML = (trade || []).map(d => `
            <tr><td>${d.id}</td><td class="text-primary">${cur}${fmt(d.amount)}</td><td>${formatFullDate(d.created_at)}</td>
            <td>${d.market}</td><td>${d.status}</td><td><button class="btn btn-sm btn-danger" onclick="deleteRecord('trade', ${d.id})">Delete</button></td></tr>`).join('');
    }

    // 2. GENERAL HISTORY (cvcx2)
    const { data: hist } = await supabase.from('history').select('*').eq('uuid', USERID).order('created_at', { ascending: false });
    const histBody = document.getElementById('cvcx2');
    if (histBody) {
        histBody.innerHTML = (hist || []).map(d => `
            <tr><td>${d.id}</td><td>${formatFullDate(d.created_at)}</td><td class="text-success">${cur}${fmt(d.amount)}</td>
            <td>${d.address}</td><td>${d.cryptoCurrnecy || ''}</td><td>${d.status}</td><td><button class="btn btn-sm btn-danger" onclick="deleteRecord('history', ${d.id})">Delete</button></td></tr>`).join('');
    }

    // 3. PENDING DEPOSIT APPROVAL (cvcx3)
    const { data: pendingDep } = await supabase.from('pendingDeposit').select('*').eq('uuid', USERID);
    const depBody = document.getElementById('cvcx3');
    if (depBody) {
        depBody.innerHTML = (pendingDep || []).map(d => `
            <tr><td>${d.id}</td><td>${formatFullDate(d.created_at)}</td><td>${d.address}</td><td>${d.crypto}</td><td>${cur}${fmt(d.amount)}</td>
            <td><a href="${d.imageProf}" target="_blank">View</a></td><td>${d.status}</td>
            <td><button class="btn btn-sm btn-success" onclick="manageDeposit(${d.id}, ${d.amount}, true)">Approve</button></td>
            <td><button class="btn btn-sm btn-danger" onclick="manageDeposit(${d.id}, ${d.amount}, false)">Delete</button></td></tr>`).join('');
    }

    // 4. AWAITING WITHDRAW APPROVAL (cvcx4)
    const { data: pendingWit } = await supabase.from('withdraw').select('*').eq('uuid', USERID).eq('status', 'Pending');
    const witPendingBody = document.getElementById('cvcx4');
    if (witPendingBody) {
        witPendingBody.innerHTML = (pendingWit || []).map(w => `
            <tr><td>${w.id}</td><td>${formatFullDate(w.created_at)}</td><td>${w.crypto_bank}</td><td class="text-danger">${cur}${fmt(w.amount)}</td>
            <td>${w.acct_name}</td><td>${w.address_account}</td><td>${w.swift || '-'}</td><td>${w.status}</td>
            <td><button class="btn btn-sm btn-success" onclick="manageWithdraw(${w.id}, ${w.amount}, true)">Approve</button></td></tr>`).join('');
    }

    // 5. WITHDRAW HISTORY (cvcx5) - Only shows approved withdrawals
    const { data: approvedWit } = await supabase.from('approvedWithdraw').select('*').eq('uuid', USERID).order('created_at', { ascending: false });
    const witHistoryBody = document.getElementById('cvcx5');
    if (witHistoryBody) {
        witHistoryBody.innerHTML = (approvedWit || []).map(w => `
            <tr><td>${w.id}</td><td>${formatFullDate(w.created_at)}</td><td>${w.crypto_bank}</td><td class="text-success">${cur}${fmt(w.amount)}</td>
            <td>${w.acct_name}</td><td>${w.address_account}</td><td>${w.status}</td><td><button class="btn btn-sm btn-danger" onclick="deleteRecord('approvedWithdraw', ${w.id})">Delete</button></td></tr>`).join('');
    }
}

/** * MANAGE DEPOSIT: Credits Balance + Total Deposit 
 */
/** * MANAGE DEPOSIT: Credits Balance + Total Deposit + Records Crypto Type
 */
window.manageDeposit = async (id, amount, isApproved) => {
    showSpinner();
    const cache = JSON.parse(localStorage.getItem("user_cache"));
    const amt = cleanNum(amount);

    try {
        if (isApproved) {
            // 1. Fetch the specific record to get the 'crypto' currency type
            const { data: depositRecord } = await supabase
                .from('pendingDeposit')
                .select('crypto')
                .eq('id', id)
                .single();

            // 2. Insert into History with the crypto currency field
            await supabase.from('history').insert({
                amount: amt,
                date: new Date().toLocaleDateString(),
                status: 'Deposit',
                uuid: USERID,
                address: 'Approved',
                cryptoCurrnecy: depositRecord?.crypto || 'Crypto' // Ensures this field isn't empty
            });

            // 3. Update User Totals
            await supabase.from('bitboldxusers').update({
                accountBalance: cleanNum(cache.accountBalance) + amt,
                totaldeposit: cleanNum(cache.totaldeposit) + amt,
                pendingdeposit: Math.max(0, cleanNum(cache.pendingdeposit) - amt)
            }).eq('uuid', USERID);
        } else {
            // If rejected, just clear the pending amount from user profile
            await supabase.from('bitboldxusers').update({
                pendingdeposit: Math.max(0, cleanNum(cache.pendingdeposit) - amt)
            }).eq('uuid', USERID);
        }

        // 4. Delete from pendingDeposit table
        await supabase.from('pendingDeposit').delete().eq('id', id);

    } catch (err) {
        console.error("Deposit Management Error:", err);
    } finally {
        hideSpinner();
        window.renderAll(); // Refresh tables
    }
};

/** * MANAGE WITHDRAW: Moves to approvedWithdraw table 
 */
window.manageWithdraw = async (id, amount, isApproved) => {
    showSpinner();
    const cache = JSON.parse(localStorage.getItem("user_cache"));
    const amt = cleanNum(amount);
    if (isApproved) {
        const { data: w } = await supabase.from('withdraw').select('*').eq('id', id).single();
        await supabase.from('approvedWithdraw').insert({
            uuid: USERID, crypto_bank: w.crypto_bank, amount: amt, acct_name: w.acct_name,
            address_account: w.address_account, status: 'Completed', date: new Date().toLocaleDateString()
        });
        await supabase.from('bitboldxusers').update({
            totalwithdraw: cleanNum(cache.totalwithdraw) + amt,
            pendingwithdraw: Math.max(0, cleanNum(cache.pendingwithdraw) - amt)
        }).eq('uuid', USERID);
    }
    await supabase.from('withdraw').delete().eq('id', id);
    hideSpinner();
    window.renderAll();
};

window.deleteRecord = async (table, id) => {
    if (confirm("Delete this record?")) {
        await supabase.from(table).delete().eq('id', id);
        window.renderAll();
    }
};

window.renderAll = renderAll;
renderAll();