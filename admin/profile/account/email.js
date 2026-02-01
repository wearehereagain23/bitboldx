import { supabase, USERID } from './app.js';

export async function loadMessages() {
    const chat = document.getElementById('chat');
    if (!chat) return;

    const { data, error } = await supabase
        .from('email')
        .select('*')
        .eq('uuid', USERID)
        .order('created_at', { ascending: true }); // Keep ascending so oldest is top, newest is bottom

    if (error) return;

    chat.innerHTML = data.map(m => {
        const isAdmin = m.admin === 'admin';
        return `
        <div class="d-flex flex-column ${isAdmin ? 'align-items-end' : 'align-items-start'} mb-3">
            <div class="card p-3 ${isAdmin ? 'bg-primary text-white' : 'bg-light'}" style="max-width: 80%; border-radius: 15px;">
                <small class="fw-bold" style="font-size: 0.7rem;">Subject: ${m.subject || 'Support'}</small>
                <p class="mb-1">${m.message}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <small style="opacity: 0.7; font-size: 0.65rem;">${m.date}</small>
                    <button class="btn btn-sm text-danger p-0 ms-2" style="font-size: 0.65rem;" onclick="window.deleteRecord('email', ${m.id})">Delete</button>
                </div>
            </div>
        </div>`;
    }).join('');

    // THIS IS THE FIX: Automatically scroll to the bottom after content is added
    chat.scrollTo({
        top: chat.scrollHeight,
        behavior: 'smooth' // Makes it look like a real chat
    });
}

// Handle sending a reply
document.getElementById('reply')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input[name="chat"]');
    if (!input || !input.value.trim()) return;

    const messageText = input.value;
    input.value = ''; // Clear immediately for better UX

    await supabase.from('email').insert({
        uuid: USERID,
        message: messageText,
        admin: 'admin',
        date: new Date().toLocaleString(),
        subject: "Admin Response"
    });

    // Realtime in app.js will trigger loadMessages(), which handles the scroll
});