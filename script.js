import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getDatabase, push, ref, serverTimestamp, set } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyCfqOOHEuUaZ_Lx1zQJfczgzv7eJs8gszw",
    authDomain: "dental-7dbb6.firebaseapp.com",
    projectId: "dental-7dbb6",
    databaseURL: "https://dental-7dbb6-default-rtdb.firebaseio.com",
    storageBucket: "dental-7dbb6.firebasestorage.app",
    messagingSenderId: "771179176224",
    appId: "1:771179176224:web:ec42729781b1b4413d7745",
    measurementId: "G-3270KMQCD8"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseApp);

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('appointmentModal');
    window.openModal = function() {
        if (!modal) return;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        const dateInput = document.getElementById('pDate');
        if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
    };
    window.closeModal = function() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };
    if (modal) {
        window.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    const form = document.getElementById('appointmentForm');
    const success = document.getElementById('appointmentSuccess');
    const errorMessage = document.getElementById('appointmentError');

    if (form) form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('pName').value;
        const phone = document.getElementById('pPhone').value;
        const date = document.getElementById('pDate').value;
        const time = document.getElementById('pTime').value;
        const reason = document.getElementById('pReason').value;
        const submitButton = form.querySelector('button[type="submit"]');

        if (errorMessage) {
            errorMessage.style.display = 'none';
            errorMessage.textContent = '';
        }
        submitButton.disabled = true;
        submitButton.textContent = 'Saving appointment...';

        try {
            const appointmentRef = push(ref(db, 'appointments'));
            await set(appointmentRef, {
                patientName: name.trim(),
                phone: phone.trim(),
                appointmentDate: date,
                appointmentTime: time,
                reason: reason.trim(),
                doctor: 'Dr. Akshat Lahoti',
                consultationFee: 500,
                status: 'pending',
                createdAt: serverTimestamp()
            });

            form.style.display = 'none';
            success.style.display = 'block';
            success.textContent = '🎉 Appointment saved for ' + name + ' on ' + date + ' at ' + time + '!';

            setTimeout(() => {
                closeModal();
                form.reset();
                form.style.display = 'block';
                success.style.display = 'none';
                submitButton.disabled = false;
                submitButton.textContent = 'Confirm Appointment (Pay ₹500 at Clinic)';
            }, 3000);
        } catch (error) {
            console.error('Could not save appointment:', error);
            submitButton.disabled = false;
            submitButton.textContent = 'Confirm Appointment (Pay ₹500 at Clinic)';
            if (errorMessage) {
                errorMessage.textContent = 'Unable to save the appointment. Please check Firebase permissions and try again.';
                errorMessage.style.display = 'block';
            }
        }
    });

    const chatbot = document.getElementById('chatbot');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotForm = document.getElementById('chatbotForm');
    const chatbotInput = document.getElementById('chatbotInput');

    if (chatbot && chatbotToggle && chatbotClose && chatbotMessages && chatbotForm && chatbotInput) {
        function setChatOpen(open) {
            chatbot.classList.toggle('open', open);
            chatbotToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            document.getElementById('chatbotPanel').setAttribute('aria-hidden', open ? 'false' : 'true');
            if (open) setTimeout(() => chatbotInput.focus(), 100);
        }

        chatbotToggle.addEventListener('click', () => setChatOpen(!chatbot.classList.contains('open')));
        chatbotClose.addEventListener('click', () => setChatOpen(false));

        function addMessage(text, sender) {
            const message = document.createElement('div');
            message.className = 'chat-message ' + sender;
            message.textContent = text;
            chatbotMessages.appendChild(message);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function getBotResponse(question) {
            const text = question.toLowerCase();
            if (text.includes('book') || text.includes('appointment') || text.includes('slot')) {
                return 'You can book an appointment with Dr. Akshat Lahoti for ₹500. Click the "Book Appointment" button to choose a date and time.';
            }
            if (text.includes('time') || text.includes('timing') || text.includes('open') || text.includes('hour')) {
                return 'The clinic is open every day from 09:00 AM to 09:00 PM.';
            }
            if (text.includes('address') || text.includes('location') || text.includes('where')) {
                return 'We are at 2335, E-Sudama Nagar, Service Road, E-Sector, Indore, M.P. 452009.';
            }
            if (text.includes('doctor') || text.includes('dentist') || text.includes('akshat')) {
                return 'Dr. Akshat Lahoti (BDS, MDS) provides dental and maxillofacial care. Consultation fee is ₹500.';
            }
            if (text.includes('root canal') || text.includes('tooth') || text.includes('wisdom') || text.includes('pain') || text.includes('implant')) {
                return 'We offer root canal treatment, wisdom tooth extraction, dental implants, jaw surgery, braces, and preventive dental care. For severe pain or swelling, please contact the clinic promptly.';
            }
            return 'Thanks for your message. I can help with appointments, clinic timings, location, doctors, and treatments. For urgent dental or medical concerns, please contact the clinic directly.';
        }

        function sendQuestion(question) {
            const cleanQuestion = question.trim();
            if (!cleanQuestion) return;
            addMessage(cleanQuestion, 'user');
            setTimeout(() => addMessage(getBotResponse(cleanQuestion), 'bot'), 350);
        }

        chatbotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const question = chatbotInput.value;
            chatbotInput.value = '';
            sendQuestion(question);
        });

        chatbotMessages.addEventListener('click', (e) => {
            const button = e.target.closest('[data-question]');
            if (!button) return;
            sendQuestion(button.dataset.question);
        });
    }
});
