import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';
const supabase = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);

function showSpinnerModal() {
    document.getElementById('spinnerModal').style.display = 'flex';
}

function hideSpinnerModal() {
    document.getElementById('spinnerModal').style.display = 'none';
}

const formDAT = document.getElementById('fomm');

formDAT.addEventListener('submit', async (event) => {
    event.preventDefault();
    showSpinnerModal();

    const formData = new FormData(formDAT);
    let email = formData.get('email').toLowerCase().trim();
    let firstName = formData.get('firstName').trim();
    let lastName = formData.get('lastName').trim();
    let country = formData.get('country').trim();
    let currency = formData.get('currency');
    let phone = formData.get('phone').trim();
    let password = formData.get('password').trim();
    let password_confirmation = formData.get('con_password').trim();

    // 1. Basic Validation
    if (password !== password_confirmation) {
        hideSpinnerModal();
        return Swal.fire('Error', 'Passwords do not match', 'error');
    }

    try {
        // 2. Check if email already exists in your local users table
        const { data: existingUser, error: checkError } = await supabase
            .from('bitboldxusers')
            .select('email')
            .eq('email', email)
            .single();

        if (existingUser) {
            hideSpinnerModal();
            return Swal.fire('Error', 'An account with this email already exists.', 'error');
        }


        // 4. Generate a Local UUID for the session
        const localUuid = crypto.randomUUID();

        // 5. Insert into Users Table (Local Auth)
        const { data, error } = await supabase
            .from('bitboldxusers')
            .insert([{
                uuid: localUuid,
                firstName: firstName,
                lastName: lastName,
                country: country,
                password: password, // Note: Should be hashed in production
                currency: currency,
                email: email,
                phone: phone,
                active: true,
            }]);

        if (error) throw error;

        // 6. Create Local Session (for Dashboard checks)
        localStorage.setItem('user_session', JSON.stringify({
            email: email,
            uuid: localUuid,
            isLoggedIn: true
        }));

        hideSpinnerModal();

        // Success redirect
        Swal.fire({
            title: 'Success!',
            text: 'Account created successfully',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false
        }).then(() => {
            window.location.href = "../dash/index.html";
        });

    } catch (err) {
        hideSpinnerModal();
        console.error(err);
        Swal.fire('Error', err.message || 'Registration failed', 'error');
    }
});