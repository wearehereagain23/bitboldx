import { supabase, USERID, fmt, cleanNum, showSpinner, hideSpinner } from './app.js';

async function renderAll() {
    const cache = JSON.parse(localStorage.getItem("user_cache") || "{}");
    const cur = cache.currency || "$";

    // Clear containers before rendering
    const tradeBody = document.getElementById('cvcx');
    const historyBody = document.getElementById('cvcx2');
    const withdrawBody = document.getElementById('cvcx4');

    if (tradeBody) tradeBody.innerHTML = "";
    if (historyBody) historyBody.innerHTML = "";
    if (withdrawBody) withdrawBody.innerHTML = "";

    // Fetch Trade
    const { data: t } = await supabase.from('trade').select('*').eq('uuid', USERID).order('created_at', { ascending: false });
    if (t && tradeBody) {
        tradeBody.innerHTML = t.map(d => `
            <tr>
                <td>${d.id}</td>
                <td class="text-primary">${cur}${fmt(d.amount)}</td>
                <td>${d.date}</td>
                <td>${d.market}</td>
                <td>${d.status}</td>
                <td><button class="btn btn-sm btn-danger" onclick="deleteRecord('trade', ${d.id})">Delete</button></td>
            </tr>`).join('');
    }

    // Fetch History
    const { data: h } = await supabase.from('history').select('*').eq('uuid', USERID).order('created_at', { ascending: false });
    if (h && historyBody) {
        historyBody.innerHTML = h.map(d => `
            <tr>
                <td>${d.id}</td>
                <td>${d.date}</td>
                <td class="text-success">${cur}${fmt(d.amount)}</td>
                <td>${d.address}</td>
                <td>${d.cryptoCurrnecy}</td>
                <td>${d.status}</td>
                <td><button class="btn btn-sm btn-danger" onclick="deleteRecord('history', ${d.id})">Delete</button></td>
            </tr>`).join('');
    }
}

/**
 * GLOBAL DELETE FUNCTION
 * Fixed: Explicitly attached to window so HTML buttons can see it.
 */
window.deleteRecord = async (table, id) => {
    const { isConfirmed } = await Swal.fire({
        title: "Are you sure?",
        text: `Delete item #${id} from ${table}?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    });

    if (isConfirmed) {
        showSpinner();
        const { error } = await supabase.from(table).delete().eq('id', id);
        hideSpinner();
        if (error) {
            Swal.fire("Error", error.message, "error");
        } else {
            // No manual refresh needed if Realtime is active in app.js
            Swal.fire("Deleted!", "Record removed successfully.", "success");
        }
    }
};

/**
 * WITHDRAWAL APPROVAL LOGIC
 */
window.approveWithdrawal = async (id, amount) => {
    const { isConfirmed } = await Swal.fire({
        title: "Approve Withdrawal?",
        text: "This will move funds from Pending to Total Withdrawn.",
        icon: "question",
        showCancelButton: true
    });

    if (isConfirmed) {
        showSpinner();
        const cache = JSON.parse(localStorage.getItem("user_cache"));
        const amt = cleanNum(amount);

        // Update user balances
        await supabase.from('bitboldxusers').update({
            pendingwithdraw: Math.max(0, cleanNum(cache.pendingwithdraw) - amt),
            totalwithdraw: cleanNum(cache.totalwithdraw) + amt
        }).eq('uuid', USERID);

        // Update withdrawal status
        await supabase.from('withdraw').update({ status: 'Approved' }).eq('id', id);

        hideSpinner();
        Swal.fire("Approved", "Transaction finalized", "success");
    }
};

window.renderAll = renderAll;
renderAll();