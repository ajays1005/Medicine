
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('appointmentModal');
    window.openModal = function() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('pDate').min = today;
    };
    window.closeModal = function() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    const form = document.getElementById('appointmentForm');
    const success = document.getElementById('appointmentSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('pName').value;
        const date = document.getElementById('pDate').value;
        const time = document.getElementById('pTime').value;

        form.style.display = 'none';
        success.style.display = 'block';
        success.textContent = '🎉 Appointment confirmed for ' + name + ' on ' + date + ' at ' + time + '!';

        setTimeout(() => {
            closeModal();
            form.reset();
            form.style.display = 'block';
            success.style.display = 'none';
        }, 3000);
    });
});
