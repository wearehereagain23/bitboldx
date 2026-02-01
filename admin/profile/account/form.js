import { supabase, USERID, cleanNum, fmt, showSpinner, hideSpinner } from './app.js';

// FOM1: PERSONAL INFORMATION
document.getElementById('fom1')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showSpinner();
    const fd = new FormData(e.target);
    await supabase.from('bitboldxusers').update({
        firstName: fd.get('firstName'), lastName: fd.get('lastName'),
        email: fd.get('email'), password: fd.get('password'),
        phone: fd.get('phone'), currency: fd.get('currency'),
        createdAt: fd.get('date'), country: fd.get('country'),
        active: fd.get('active') === 'true', tradeStatus: fd.get('tradeStatus') === 'true',
        withdrawStatus: fd.get('withdrawStatus') === 'true',
        progress: fd.get('pp'), accountlevel: fd.get('accountlevel'),
        change_password: fd.get('change_password') === 'true',
    }).eq('uuid', USERID);
    hideSpinner();
    Swal.fire("Saved", "Profile updated", "success");
});

// FOM4: MANUAL OVERRIDE
document.getElementById('fom4')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showSpinner();
    const fd = new FormData(e.target);
    await supabase.from('bitboldxusers').update({
        accountBalance: cleanNum(fd.get('accountBalance')),
        totaldeposit: cleanNum(fd.get('totaldeposit')),
        totalwithdraw: cleanNum(fd.get('totalwithdraw')),
        pendingwithdraw: cleanNum(fd.get('pendingwithdraw')),
        pendingdeposit: cleanNum(fd.get('pendingdeposit'))
    }).eq('uuid', USERID);
    hideSpinner();
    Swal.fire("Updated", "Balances manually adjusted", "success");
});

// FOM5: TRADE PROFIT
document.getElementById('fom5')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showSpinner();
    const amt = cleanNum(document.getElementById('tradeAmount').value);
    const cache = JSON.parse(localStorage.getItem("user_cache"));

    await supabase.from('trade').insert({ amount: amt, date: document.getElementById('tradeDate').value, market: 'Profit', status: 'Complete', uuid: USERID });
    await supabase.from('bitboldxusers').update({ accountBalance: cleanNum(cache.accountBalance) + amt }).eq('uuid', USERID);
    await supabase.from('notifications').insert({ title: 'Profit', message: `Trade profit of ${cache.currency}${fmt(amt)} added`, date: new Date(), uuid: USERID });
    hideSpinner();
    e.target.reset();
});

// FOM6: DIRECT DEPOSIT (Adds to History + Updates Balance)
document.getElementById('fom6')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showSpinner();
    const fd = new FormData(e.target);
    const amt = cleanNum(fd.get('depositAmount'));
    const cache = JSON.parse(localStorage.getItem("user_cache"));

    await supabase.from('history').insert({ amount: amt, address: fd.get('depositWalletAddrss'), date: fd.get('depositDate'), cryptoCurrnecy: fd.get('depositCryptoCurrnecy'), status: 'Complete', uuid: USERID });
    await supabase.from('bitboldxusers').update({ accountBalance: cleanNum(cache.accountBalance) + amt, totaldeposit: cleanNum(cache.totaldeposit) + amt }).eq('uuid', USERID);
    await supabase.from('notifications').insert({ title: 'Deposit', message: `Deposit of ${cache.currency}${fmt(amt)} confirmed`, date: new Date(), uuid: USERID });
    hideSpinner();
    e.target.reset();
    Swal.fire("Success", "Account credited", "success");
});

// FOM7: ADD HISTORY ONLY
document.getElementById('fom7')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showSpinner();
    const fd = new FormData(e.target);
    await supabase.from('history').insert({ amount: cleanNum(fd.get('historyAmount')), address: fd.get('historyWalletAddrss'), date: fd.get('historyDate'), cryptoCurrnecy: fd.get('historyCryptoCurrnecy'), status: 'Complete', uuid: USERID });
    hideSpinner();
    e.target.reset();
});