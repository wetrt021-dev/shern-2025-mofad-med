document.addEventListener('DOMContentLoaded', () => {
    // --- DATABASE (Sample Data) ---
    const studentsData = [
        { id: 240311791, examNumber: 8135, name: "ودود لؤي الشعبان", mother: "مجدولين", university: "حمص", nationalId: "04080040026", gender: "ذكر", nationality: "عربي سوري", hs_grade: 2349, grades: { 'الفيزياء': 81, 'الكيمياء': 88, 'اللغة الإنكليزية 1': 67, 'بيولوجيا الخلية': 91, 'تاريخ العلوم الطبية': 91, 'الوراثة الطبية': 94, 'الإحصاء الطبي': 85, 'اللغة الإنكليزية 2': 70, 'التشريح العام': 90, 'الفيزيولوجيا الطبية': 86 } },
        { id: 240314159, examNumber: 8211, name: "هود غياث قصراوي", mother: "نادين", university: "حمص", nationalId: "04140072039", gender: "ذكر", nationality: "عربي سوري", hs_grade: 2377, grades: { 'الفيزياء': 75, 'الكيمياء': 67, 'اللغة الإنكليزية 1': 74, 'بيولوجيا الخلية': 78, 'تاريخ العلوم الطبية': 86, 'الوراثة الطبية': 86, 'الإحصاء الطبي': 81, 'اللغة الإنكليزية 2': 87, 'التشريح العام': 83, 'الفيزيولوجيا الطبية': 80 } },
        { id: 240314160, examNumber: 8124, name: "هود ماجد شحود", mother: "جميلة", university: "حمص", nationalId: "04140061505", gender: "ذكر", nationality: "عربي سوري", hs_grade: 2339, grades: { 'الفيزياء': 65, 'الكيمياء': 70, 'اللغة الإنكليزية 1': 65, 'بيولوجيا الخلية': 58, 'تاريخ العلوم الطبية': 62, 'الوراثة الطبية': 85, 'الإحصاء الطبي': 70, 'اللغة الإنكليزية 2': 75, 'التشريح العام': 83, 'الفيزيولوجيا الطبية': 65 } },
        { id: 240318976, examNumber: 7719, name: "هيا أسامة الديب", mother: "ايمان", university: "حمص", nationalId: "04010965989", gender: "انثى", nationality: "عربي سوري", hs_grade: 2342, grades: { 'الفيزياء': 73, 'الكيمياء': 60, 'اللغة الإنكليزية 1': 83, 'بيولوجيا الخلية': 78, 'تاريخ العلوم الطبية': 70, 'الوراثة الطبية': 61, 'الإحصاء الطبي': 68, 'اللغة الإنكليزية 2': 86, 'التشريح العام': 53, 'فيزيولوجيا طبية': 60 } }
    ];

    const practicalMarksData = {
        240311791: { 'الفيزيولوجيا الطبية': { اعمال: 10, مذاكرة: 9, امتحان: 10 }, 'التشريح العام': { اعمال: 10, مذاكرة: 7, امتحان: 7 }, 'الفيزياء الطبية': { اعمال: 8, مذاكرة: 10, امتحان: 8 }, 'الكيمياء': { اعمال: 10, مذاكرة: 7, امتحان: 8 }, 'بيولوجيا الخليّة': { اعمال: 10, مذاكرة: 9, امتحان: 9 } },
        240314159: { 'الفيزيولوجيا الطبية': { اعمال: 10, مذاكرة: 4, امتحان: 10 }, 'التشريح العام': { اعمال: 8, مذاكرة: 8, امتحان: 5 }, 'الفيزياء الطبية': { اعمال: 7, مذاكرة: 2, امتحان: 8 }, 'الكيمياء': { اعمال: 10, مذاكرة: 8, امتحان: 6 }, 'بيولوجيا الخليّة': { اعمال: 10, مذاكرة: 1, امتحان: 2 } },
        240314160: { 'الفيزيولوجيا الطبية': { اعمال: 8, مذاكرة: 7, امتحان: 8 }, 'التشريح العام': { اعمال: 8, مذاكرة: 6, امتحان: 8 }, 'الفيزياء الطبية': { اعمال: 7, مذاكرة: 8, امتحان: 7 }, 'الكيمياء': { اعمال: 10, مذاكرة: 9, امتحان: 6 }, 'بيولوجيا الخليّة': { اعمال: 10, مذاكرة: 5, امتحان: 6 } },
        240318976: { 'الفيزيولوجيا الطبية': { اعمال: 10, مذاكرة: 9, امتحان: 8 }, 'التشريح العام': { اعمال: 9, مذاكرة: 9, امتحان: 8 }, 'الفيزياء الطبية': { اعمال: 8, مذاكرة: 3, امتحان: 3 }, 'الكيمياء': { اعمال: 10, مذاكرة: 10, امتحان: 6 }, 'بيولوجيا الخليّة': { اعمال: 10, مذاكرة: 6.5, امتحان: 6.5 } }
    };

    const desiresList = [
        { id: 1, name: 'الطب البشري - عام', city: 'دمشق', acceptance_rate: 90.89 }, { id: 2, name: 'الطب البشري - عام', city: 'حلب', acceptance_rate: 85.79 }, { id: 3, name: 'الطب البشري - عام', city: 'اللاذقية', acceptance_rate: 89.38 },
        { id: 4, name: 'الطب البشري - عام', city: 'طرطوس', acceptance_rate: 90.701 }, { id: 5, name: 'الطب البشري - عام', city: 'حمص', acceptance_rate: 86.41 }, { id: 6, name: 'الطب البشري - عام', city: 'حماه', acceptance_rate: 88.46 },
        { id: 8, name: 'طب الأسنان - عام', city: 'دمشق', acceptance_rate: 84.95 }, { id: 9, name: 'طب الأسنان - عام', city: 'حلب', acceptance_rate: 83.037 }, { id: 10, name: 'طب الأسنان - عام', city: 'اللاذقية', acceptance_rate: 82.77 },
        { id: 11, name: 'طب الأسنان - عام', city: 'حمص', acceptance_rate: 80.401 }, { id: 12, name: 'طب الأسنان - عام', city: 'حماه', acceptance_rate: 79.263 }, { id: 13, name: 'طب الأسنان - عام', city: 'طرطوس', acceptance_rate: 81.37 },
        { id: 15, name: 'الصيدلة - عام', city: 'دمشق', acceptance_rate: 75.48 }, { id: 16, name: 'الصيدلة - عام', city: 'حلب', acceptance_rate: 68.769 }, { id: 17, name: 'الصيدلة - عام', city: 'اللاذقية', acceptance_rate: 72.77 },
        { id: 18, name: 'الصيدلة - عام', city: 'حمص', acceptance_rate: 66.012 }, { id: 19, name: 'الصيدلة - عام', city: 'حماه', acceptance_rate: 67.99 }, { id: 20, name: 'الصيدلة - عام', city: 'طرطوس', acceptance_rate: 73.69 },
        // ... add all other desires from the document ...
    ];

    // --- STATE MANAGEMENT ---
    let currentStudent = null;
    let applicationCode = null;
    let paymentCode = null;
    let selectedDesires = [];
    let notifications = [];
    let resultClickCount = 0;


    // --- DOM ELEMENTS ---
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-link');
    const nextButtons = document.querySelectorAll('.btn-next');
    const prevButtons = document.querySelectorAll('.btn-prev');

    // Modals
    const messageModal = document.getElementById('messageModal');
    const modalMessage = document.getElementById('modal-message');
    const modalIcon = document.getElementById('modal-icon');
    const closeModalBtns = document.querySelectorAll('.close-modal-btn');
    const stepsModal = document.getElementById('stepsModal');
    const notificationsModal = document.getElementById('notificationsModal');
    const affairsLoginModal = document.getElementById('affairsLoginModal');

    // Icons
    const notificationsIcon = document.getElementById('notifications-icon');
    const stepsIcon = document.getElementById('steps-icon');
    const notificationDot = document.querySelector('.notification-dot');
    
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');

    // Navigation Menu
    const menuButton = document.getElementById('menu-button');
    const sideNav = document.getElementById('side-nav');
    const closeNavBtn = document.getElementById('close-nav-btn');

    // --- HELPER FUNCTIONS ---
    
    /**
     * Shows a specific page by its ID and hides others.
     * @param {string} pageId The ID of the page to show.
     */
    const showPage = (pageId) => {
        pages.forEach(page => {
            page.classList.remove('active');
        });
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            window.scrollTo(0, 0);
        }
    };

    /**
     * Displays a styled modal message.
     * @param {string} message The message to display.
     * @param {string} type 'success', 'error', or 'warning'.
     */
    const showMessage = (message, type = 'success') => {
        modalMessage.textContent = message;
        modalIcon.innerHTML = '';
        messageModal.style.display = 'block';

        if (type === 'success') {
            modalIcon.innerHTML = '<i class="fas fa-check-circle" style="color: var(--success-color);"></i>';
        } else if (type === 'error') {
            modalIcon.innerHTML = '<i class="fas fa-times-circle" style="color: var(--error-color);"></i>';
        } else if (type === 'warning') {
            modalIcon.innerHTML = '<i class="fas fa-exclamation-triangle" style="color: var(--orange-color);"></i>';
        }
    };

    /**
     * Adds a notification to the list and shows the red dot.
     * @param {string} message The notification message.
     */
    const addNotification = (message) => {
        notifications.unshift(message); // Add to the beginning
        notificationDot.style.display = 'block';
        updateNotificationsModal();
    };

    const updateNotificationsModal = () => {
        const list = document.getElementById('notificationsList');
        list.innerHTML = '';
        if (notifications.length === 0) {
            list.innerHTML = '<li>لا توجد إشعارات جديدة.</li>';
        } else {
            notifications.forEach(notif => {
                const li = document.createElement('li');
                li.textContent = notif;
                list.appendChild(li);
            });
        }
    };

    /**
     * Generates a random numeric string of a given length.
     * @param {number} length The desired length of the code.
     * @returns {string} The generated code.
     */
    const generateRandomCode = (length) => {
        return Math.floor(Math.pow(10, length - 1) + Math.random() * 9 * Math.pow(10, length - 1)).toString();
    };
    
    /**
     * Converts a number to its Arabic word representation.
     * @param {number} num The number to convert.
     * @returns {string} The number in Arabic words.
     */
    const numberToWords = (num) => {
        // This is a simplified version. A full library would be needed for complex cases.
        const ones = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
        const tens = ["", "عشرة", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
        
        if (num < 0 || num > 100) return num.toString();
        if (num === 100) return "مئة";
        if (num === 0) return "صفر";
        
        if (num < 10) return ones[num];
        if (num % 10 === 0) return tens[num/10];

        const unit = num % 10;
        const ten = Math.floor(num/10);

        if (num > 10 && num < 20) {
             if (num === 11) return "أحد عشر";
             if (num === 12) return "اثنا عشر";
             return ones[unit] + " عشر";
        }
        
        return ones[unit] + " و " + tens[ten];
    };

    /**
     * Finds student data by a partial or full exam number.
     * @param {string} input The search input.
     * @returns {object|null} The student object or null if not found.
     */
    const findStudentByExamNumber = (input) => {
        return studentsData.find(s => s.examNumber.toString().includes(input));
    };

    /**
     * Finds student data by university ID.
     * @param {number} id The university ID.
     * @returns {object|null} The student object or null if not found.
     */
     const findStudentById = (id) => {
        return studentsData.find(s => s.id === parseInt(id));
     };

    /**
     * Saves user state to localStorage.
     */
    const saveData = () => {
        const studentState = {
            currentStudent,
            applicationCode,
            paymentCode,
            selectedDesires,
            notifications
        };
        localStorage.setItem('studentState', JSON.stringify(studentState));
    };
    
    /**
     * Loads user state from localStorage.
     */
    const loadData = () => {
        const savedState = localStorage.getItem('studentState');
        if (savedState) {
            const state = JSON.parse(savedState);
            currentStudent = state.currentStudent;
            applicationCode = state.applicationCode;
            paymentCode = state.paymentCode;
            selectedDesires = state.selectedDesires || [];
            notifications = state.notifications || [];
            if (notifications.length > 0) {
                notificationDot.style.display = 'block';
            }
        }
    };


    // --- PAGE LOGIC ---

    // Page 0 & 0.5: Account Creation
    document.getElementById('showCreateAccountBtn').addEventListener('click', () => showPage('createAccountPage'));

    document.getElementById('createAccountBtn').addEventListener('click', () => {
        const email = document.getElementById('signup-email').value;
        const pass = document.getElementById('signup-password').value;
        const confirmPass = document.getElementById('signup-confirm-password').value;

        if (!email || !pass || !confirmPass) {
            return showMessage('الرجاء ملء جميع الحقول', 'error');
        }
        if (pass !== confirmPass) {
            return showMessage('كلمتا السر غير متطابقتين', 'error');
        }

        const verificationCode = generateRandomCode(6);
        sessionStorage.setItem('verificationCode', verificationCode);
        sessionStorage.setItem('tempEmail', email);
        sessionStorage.setItem('tempPass', pass);

        document.getElementById('verification-section').style.display = 'block';
        
        showMessage(`رمز الدخول الى موقع مفاضلة الفرز هو: ${verificationCode}`, 'success');
        addNotification(`رمز توثيق حسابك هو: ${verificationCode}`);
    });

    document.getElementById('verifyAccountBtn').addEventListener('click', () => {
        const enteredCode = document.getElementById('verification-code').value;
        const correctCode = sessionStorage.getItem('verificationCode');

        if (enteredCode === correctCode) {
            // In a real app, save to a database. Here we just confirm.
            localStorage.setItem('userEmail', sessionStorage.getItem('tempEmail'));
            localStorage.setItem('userPass', sessionStorage.getItem('tempPass'));
            
            showMessage('تم إنشاء الحساب بنجاح!', 'success');
            addNotification('نجحت عملية إنشاء الحساب.');
            saveData();
            setTimeout(() => {
                messageModal.style.display = 'none';
                showPage('page1');
            }, 1500);
        } else {
            showMessage('رمز التوثيق غير صحيح', 'error');
        }
    });


    // Page 1: Get Application Code
    const initBirthDateDropdowns = () => {
        const daySelect = document.getElementById('birthDay');
        const monthSelect = document.getElementById('birthMonth');
        const yearSelect = document.getElementById('birthYear');
        
        for (let i = 1; i <= 31; i++) daySelect.innerHTML += `<option value="${i}">${i}</option>`;
        for (let i = 1; i <= 12; i++) monthSelect.innerHTML += `<option value="${i}">${i}</option>`;
        for (let i = 2010; i >= 2000; i--) yearSelect.innerHTML += `<option value="${i}">${i}</option>`;
    };
    initBirthDateDropdowns();

    document.getElementById('searchStudentBtn').addEventListener('click', () => {
        const input = document.getElementById('examNumberInput').value;
        if (!input) return showMessage('الرجاء إدخال الرقم الامتحاني', 'error');

        const student = findStudentByExamNumber(input);
        currentStudent = student; // Set the current student

        if (student) {
            const studentCard = document.getElementById('studentCard');
            studentCard.innerHTML = `
                <h4>${student.name}</h4>
                <p>الرقم الامتحاني: ${student.examNumber}</p>
            `;
            studentCard.style.display = 'block';
            document.getElementById('studentDetails').style.display = 'none';
            document.getElementById('personalInfoForm').style.display = 'none';
        } else {
            showMessage('لم يتم العثور على الطالب', 'error');
            document.getElementById('studentCard').style.display = 'none';
        }
    });

    document.getElementById('studentCard').addEventListener('click', () => {
        if (!currentStudent) return;
        
        const detailsDiv = document.getElementById('studentDetails');
        detailsDiv.innerHTML = `
            <div class="info-card">
                <p><strong>الاسم:</strong> ${currentStudent.name.split(' ')[0]}</p>
                <p><strong>الكنية:</strong> ${currentStudent.name.split(' ').slice(-1)[0]}</p>
                <p><strong>اسم الأب:</strong> ${currentStudent.name.split(' ')[1]}</p>
                <p><strong>اسم الأم:</strong> ${currentStudent.mother}</p>
                <p><strong>الجامعة:</strong> ${currentStudent.university}</p>
                <p><strong>الجنس:</strong> ${currentStudent.gender}</p>
                <p><strong>الرقم الوطني:</strong> ${currentStudent.nationalId}</p>
                <p><strong>الجنسية:</strong> ${currentStudent.nationality}</p>
                <p><strong>الرقم الجامعي:</strong> ${currentStudent.id}</p>
            </div>
        `;
        detailsDiv.style.display = 'block';
        document.getElementById('personalInfoForm').style.display = 'block';
    });

    document.getElementById('generateCodeBtn').addEventListener('click', () => {
        if (!currentStudent) return;
        applicationCode = generateRandomCode(10);
        document.getElementById('applicationCodeDisplay').textContent = applicationCode;
        document.getElementById('applicationCodeSection').style.display = 'block';
        
        addNotification(`رمز التقدم الخاص بك للمفاضلة هو: ${applicationCode}`);
        saveData();
    });

    document.getElementById('copyCodeBtn').addEventListener('click', () => {
        if (applicationCode) {
            navigator.clipboard.writeText(applicationCode).then(() => {
                showMessage('تم نسخ الرمز بنجاح!', 'success');
            });
        }
    });


    // Page 2: Student Information
    document.getElementById('p2_loginBtn').addEventListener('click', () => {
        const appCodeInput = document.getElementById('p2_appCode').value;
        const examNumInput = document.getElementById('p2_examNum').value;

        if (appCodeInput !== applicationCode || !findStudentByExamNumber(examNumInput)) {
            return showMessage('رمز التقدم أو الرقم الامتحاني غير صحيح', 'error');
        }
        
        const student = findStudentByExamNumber(examNumInput);
        if(!student) return;

        document.getElementById('p2_studentName').textContent = `${student.name} - ${student.mother}`;
        
        const gradesBody = document.getElementById('gradesTableBody');
        gradesBody.innerHTML = '';
        const semester1 = ['الفيزياء', 'الكيمياء', 'اللغة الإنكليزية 1', 'بيولوجيا الخلية', 'تاريخ العلوم الطبية'];
        const semester2 = ['الوراثة الطبية', 'الإحصاء الطبي', 'اللغة الإنكليزية 2', 'التشريح العام', 'الفيزيولوجيا الطبية'];

        [...semester1, ...semester2].forEach(subject => {
            const grade = student.grades[subject] || student.grades[subject.replace('الإحصاء الطبي', 'إحصاء طبي')] || 0;
            const status = grade >= 60 ? '<span class="pass">ناجح</span>' : '<span class="fail">راسب</span>';
            gradesBody.innerHTML += `
                <tr>
                    <td>${subject}</td>
                    <td>${grade}</td>
                    <td>${numberToWords(grade)}</td>
                    <td>${status}</td>
                </tr>
            `;
        });
        
        const hsPercent = (student.hs_grade / 2400) * 100;
        document.getElementById('secondaryCertTableBody').innerHTML = `
            <tr>
                <td>معدل الشهادة الثانوية</td>
                <td>${student.hs_grade} / 2400</td>
                <td>${hsPercent.toFixed(4)} %</td>
            </tr>
        `;

        const s1Avg = semester1.reduce((acc, sub) => acc + (student.grades[sub] || 0), 0) / semester1.length;
        const s2Avg = semester2.reduce((acc, sub) => acc + (student.grades[sub] || 0), 0) / semester2.length;
        const farzAvg = (s1Avg * 0.3) + (s2Avg * 0.3) + (hsPercent * 0.4);

        document.getElementById('averagesTableBody').innerHTML = `
            <tr><td>المعدل المئوي للفصل الأول</td><td>${s1Avg.toFixed(4)} %</td></tr>
            <tr><td>المعدل المئوي للفصل الثاني</td><td>${s2Avg.toFixed(4)} %</td></tr>
            <tr><td><strong>معدل الفرز</strong></td><td><strong>${farzAvg.toFixed(4)} %</strong></td></tr>
        `;

        document.getElementById('p2_studentData').style.display = 'block';
    });


    // Page 3: Fees
    document.getElementById('p3_queryBtn').addEventListener('click', () => {
        const appCodeInput = document.getElementById('p3_appCode').value;
        if(appCodeInput !== applicationCode || !currentStudent) {
            return showMessage('رمز التقدم غير صحيح', 'error');
        }

        document.getElementById('p3_studentInfo').innerHTML = `
            <p><strong>الاسم الثلاثي:</strong> ${currentStudent.name}</p>
            <p><strong>الرقم الامتحاني:</strong> ${currentStudent.examNumber}</p>
        `;
        
        if(!paymentCode) paymentCode = generateRandomCode(10); // Generate only once
        document.getElementById('paymentCodeDisplay').textContent = paymentCode;
        document.getElementById('p3_paymentInfo').style.display = 'block';
        saveData();
    });

    document.getElementById('confirmPaymentBtn').addEventListener('click', () => {
        if (paymentCode) {
            showMessage('تمت عملية الدفع بنجاح!', 'success');
            addNotification('تم تأكيد دفع رسوم المفاضلة بنجاح.');
            saveData();
        }
    });

    // Page 4: Desires
    const populateDesiresDropdown = () => {
        const dropdown = document.getElementById('desiresDropdown');
        dropdown.innerHTML = '<option value="">-- اختر رغبة --</option>';
        desiresList.forEach(desire => {
            // Check if desire is already selected
            if (!selectedDesires.some(d => d.id === desire.id)) {
                dropdown.innerHTML += `<option value="${desire.id}">${desire.name} - ${desire.city}</option>`;
            }
        });
    };

    const renderSelectedDesires = () => {
        const tableBody = document.getElementById('selectedDesiresTable');
        tableBody.innerHTML = '';
        selectedDesires.forEach((desire, index) => {
            tableBody.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${desire.name}</td>
                    <td>${desire.city}</td>
                    <td><button class="btn btn-tertiary delete-desire-btn" data-id="${desire.id}"><i class="fas fa-trash-alt"></i></button></td>
                </tr>
            `;
        });
        
        // Add event listeners to new delete buttons
        document.querySelectorAll('.delete-desire-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const desireId = parseInt(e.currentTarget.getAttribute('data-id'));
                selectedDesires = selectedDesires.filter(d => d.id !== desireId);
                renderSelectedDesires();
                populateDesiresDropdown();
            });
        });
    };
    
    document.getElementById('p4_loginBtn').addEventListener('click', () => {
        const appCodeInput = document.getElementById('p4_appCode').value;
        if(appCodeInput !== applicationCode || !currentStudent) {
            return showMessage('رمز التقدم غير صحيح', 'error');
        }
        document.getElementById('p4_studentName').textContent = currentStudent.name;
        document.getElementById('p4_desiresSection').style.display = 'block';
        populateDesiresDropdown();
        renderSelectedDesires();
    });

    document.getElementById('addDesireBtn').addEventListener('click', () => {
        const dropdown = document.getElementById('desiresDropdown');
        const selectedId = parseInt(dropdown.value);
        if (!selectedId) return;

        if (selectedDesires.length >= 25) {
            return showMessage('لقد وصلت للحد الأقصى من الرغبات (25)', 'warning');
        }

        const desireToAdd = desiresList.find(d => d.id === selectedId);
        if (desireToAdd) {
            selectedDesires.push(desireToAdd);
            renderSelectedDesires();
            populateDesiresDropdown(); // This will remove the selected option
        }
    });

    document.getElementById('confirmDesiresBtn').addEventListener('click', () => {
        if (selectedDesires.length < 5) {
            return showMessage('يجب اختيار 5 رغبات على الأقل', 'warning');
        }
        
        const confirmation = confirm('تحذير: عند ضغطك على زر "تأكيد"، لن تتمكن من تعديل هذه الرغبات أبداً. هل أنت متأكد؟');
        if (confirmation) {
            showMessage('تم تثبيت رغباتك بنجاح!', 'success');
            addNotification('تم تثبيت رغبات المفاضلة الخاصة بك.');
            saveData();
            setTimeout(() => {
                messageModal.style.display = 'none';
                showPage('page5');
            }, 1500);
        }
    });

    // Page 5: Print Cards
    document.getElementById('printStudentCardBtn').addEventListener('click', () => {
        if (!currentStudent || !applicationCode || !paymentCode) {
            return showMessage('الرجاء إكمال الخطوات السابقة أولاً', 'error');
        }
        printCard('student');
    });

    document.getElementById('showAffairsCardBtn').addEventListener('click', () => {
        if (!currentStudent || !applicationCode || !paymentCode) {
            return showMessage('الرجاء إكمال الخطوات السابقة أولاً', 'error');
        }
        affairsLoginModal.style.display = 'block';
    });

    document.getElementById('affairsLoginBtn').addEventListener('click', () => {
        const serial = document.getElementById('affairsSerial').value;
        const nationalId = document.getElementById('affairsNationalId').value;
        if (serial === '11791' && nationalId === '0408002001') {
            affairsLoginModal.style.display = 'none';
            printCard('affairs');
        } else {
            showMessage('بيانات تسجيل الدخول غير صحيحة', 'error');
        }
    });
    
    // Page 6: Results
    document.getElementById('p6_showResultBtn').addEventListener('click', () => {
        const appCodeInput = document.getElementById('p6_appCode').value;
        const examNumInput = document.getElementById('p6_examNum').value;

        if (appCodeInput !== applicationCode || !findStudentByExamNumber(examNumInput)) {
            return showMessage('رمز التقدم أو الرقم الامتحاني غير صحيح', 'error');
        }
        
        resultClickCount++;
        if (resultClickCount < 4) {
            showMessage(`لم تصدر النتائج بعد.`, 'warning');
        } else {
            // Calculate final average again for result checking
            const student = currentStudent;
            const semester1 = ['الفيزياء', 'الكيمياء', 'اللغة الإنكليزية 1', 'بيولوجيا الخلية', 'تاريخ العلوم الطبية'];
            const semester2 = ['الوراثة الطبية', 'الإحصاء الطبي', 'اللغة الإنكليزية 2', 'التشريح العام', 'الفيزيولوجيا الطبية'];
            const hsPercent = (student.hs_grade / 2400) * 100;
            const s1Avg = semester1.reduce((acc, sub) => acc + (student.grades[sub] || 0), 0) / semester1.length;
            const s2Avg = semester2.reduce((acc, sub) => acc + (student.grades[sub] || 0), 0) / semester2.length;
            const farzAvg = (s1Avg * 0.3) + (s2Avg * 0.3) + (hsPercent * 0.4);

            let acceptedDesire = null;
            for (const desire of selectedDesires) {
                if(farzAvg >= desire.acceptance_rate) {
                    acceptedDesire = desire;
                    break;
                }
            }

            if(acceptedDesire) {
                showMessage(`مبارك ${student.name}! تم قبولك في: ${acceptedDesire.name} - ${acceptedDesire.city}`, 'success');
                sessionStorage.setItem('finalResult', JSON.stringify(acceptedDesire));
            } else {
                showMessage(`نأسف، ${student.name}. جميع الرغبات التي تقدمت بها مرفوضة.`, 'error');
                 sessionStorage.setItem('finalResult', JSON.stringify({rejected: true}));
            }
            document.getElementById('finalPrintBtn').style.display = 'inline-block';
        }
    });
    
    document.getElementById('finalPrintBtn').addEventListener('click', () => {
        printCard('final');
    });

    // --- CARD PRINTING LOGIC ---
    const printCard = (type) => {
        const student = currentStudent;
        if (!student) return;

        const date = new Date();
        const printDateTime = `${date.toLocaleDateString('ar-SY')} ${date.toLocaleTimeString('ar-SY')}`;
        const requestNumber = applicationCode + paymentCode;

        // Common Data
        const grades = student.grades;
        const failedSubjects = Object.values(grades).filter(g => g < 60).length;
        const studentStatus = failedSubjects < 4 ? "ناجح و منقول" : "راسب";
        
        const studentInfoTable = `
             <table class="card-table">
                <tr><td><strong>الرقم الامتحاني:</strong> ${student.examNumber}</td><td><strong>الاسم الثلاثي:</strong> ${student.name}</td></tr>
                <tr><td><strong>اسم الأم:</strong> ${student.mother}</td><td><strong>الجنسية:</strong> ${student.nationality}</td></tr>
                <tr><td><strong>الرقم الوطني:</strong> ${student.nationalId}</td><td><strong>تاريخ الميلاد:</strong> (من النموذج)</td></tr>
                <tr><td><strong>رقم الهاتف:</strong> (من النموذج)</td><td><strong>رقم الجوال:</strong> (من النموذج)</td></tr>
                <tr><td colspan="2"><strong>العنوان:</strong> (من النموذج)</td></tr>
             </table>
        `;

        const semester1 = ['الفيزياء', 'الكيمياء', 'اللغة الإنكليزية 1', 'بيولوجيا الخلية', 'تاريخ العلوم الطبية'];
        const semester2 = ['الوراثة الطبية', 'الإحصاء الطبي', 'اللغة الإنكليزية 2', 'التشريح العام', 'الفيزيولوجيا الطبية'];
        let gradesTableHTML = '<table class="card-table" style="width:100%">';
        for(let i=0; i < 5; i++){
            gradesTableHTML += `<tr>
                <td>${semester1[i]}</td><td>${grades[semester1[i]]}</td><td>${numberToWords(grades[semester1[i]])}</td>
                <td>${semester2[i]}</td><td>${grades[semester2[i]] || 0}</td><td>${numberToWords(grades[semester2[i]] || 0)}</td>
            </tr>`;
        }
        gradesTableHTML += '</table>';
        
        const hsPercent = (student.hs_grade / 2400) * 100;
        const s1Avg = semester1.reduce((acc, sub) => acc + (grades[sub] || 0), 0) / semester1.length;
        const s2Avg = semester2.reduce((acc, sub) => acc + (grades[sub] || 0), 0) / semester2.length;
        const farzAvg = (s1Avg * 0.3) + (s2Avg * 0.3) + (hsPercent * 0.4);
        
        const averagesTable = `
            <table class="card-table">
                <tr><td><strong>معدل الثانوية العامة:</strong> ${hsPercent.toFixed(4)}%</td><td><strong>معدل الفرز:</strong> ${farzAvg.toFixed(4)}%</td></tr>
            </table>
        `;
        
        let desiresTableHTML = '<table class="card-table"><thead><tr><th>ت</th><th>رمز</th><th>اسم الرغبة</th><th>المدينة</th></tr></thead><tbody>';
        selectedDesires.forEach((d, i) => {
            desiresTableHTML += `<tr><td>${i+1}</td><td>${d.id}</td><td>${d.name}</td><td>${d.city}</td></tr>`;
        });
        desiresTableHTML += '</tbody></table>';
        if (selectedDesires.length < 10) {
            desiresTableHTML += `<p style="text-align:center; font-size:12px; margin-top:10px;">عدد الرغبات التي اخترتها في المفاضلة العامة لا يخولك للتقدم بطلب تسوية في حال رفضت جميع رغباتك.</p>`;
        }
        
        let practicalsTableHTML = '';
        if (type === 'affairs' || type === 'final') {
             const practicals = practicalMarksData[student.id];
             practicalsTableHTML = `<h4>درجات العملي الخاصة بالطالب:</h4><table class="card-table"><thead><tr><th>المادة</th><th>الأعمال</th><th>المذاكرة</th><th>الامتحان</th><th>المجموع</th><th>كتابةً</th></tr></thead><tbody>`;
             for(const subject in practicals) {
                 const marks = practicals[subject];
                 const total = marks.اعمال + marks.مذاكرة + marks.امتحان;
                 practicalsTableHTML += `<tr><td>${subject}</td><td>${marks.اعمال}</td><td>${marks.مذاكرة}</td><td>${marks.امتحان}</td><td>${total}</td><td>${numberToWords(total)}</td></tr>`;
             }
             practicalsTableHTML += `</tbody></table><hr>`;
        }

        let cardContent = '';
        // Build card based on type
        if(type === 'student'){
            cardContent = `
                <div class="card-header">
                    <h3>وزارة التعليم العالي و البحث العلمي</h3>
                    <p>مفاضلة فرز السنة التحضيرية للعام 2025-2026</p>
                    <p><strong>حالة الطالب: ${studentStatus}</strong></p>
                </div>
                <hr>
                <p><strong>رقم الطلب:</strong> ${requestNumber}</p>
                <hr>
                <h4>معلومات الطالب:</h4>
                ${studentInfoTable}
                <hr>
                <h4>الدرجات والمعدلات:</h4>
                ${gradesTableHTML}
                ${averagesTable}
                <hr>
                <h4>الرغبات المسجلة:</h4>
                ${desiresTableHTML}
                <hr>
                <div class="card-footer">
                     <img src="ass.png" alt="ختم" style="width:100px; height:100px; opacity:0.8;">
                    <p>رقم البطاقة: ${generateRandomCode(8)} | تاريخ الطباعة: ${printDateTime}</p>
                </div>
            `;
        } else if (type === 'affairs') {
            cardContent = `
                 <div class="card-header">
                    <h3>وزارة التعليم العالي و البحث العلمي – شؤون الطلبة</h3>
                    <p>مديرية الامتحانات – السنة التحضيرية – جامعة حمص</p>
                    <h4>بطاقة مفاضلة فرز السنة التحضيرية للعام 2025-2026</h4>
                    <p><strong>حالة الطالب: ${studentStatus}</strong></p>
                </div>
                <hr>
                <p><strong>رقم الطلب:</strong> ${requestNumber}</p>
                <p><strong>رقم تسلسلي:</strong> ${9876000 + student.id % 1000}</p>
                <p style="font-family: 'Libre Barcode 39'; font-size: 36px;">${requestNumber}</p>
                <hr>
                <h4>معلومات الطالب:</h4>
                ${studentInfoTable}
                <hr>
                <p>تقدم الطالب <strong>(${student.name})</strong> والدته <strong>(${student.mother})</strong> ذو الرقم الجامعي <strong>(${student.id})</strong> الى مفاضلة فرز السنة التحضيرية للعام 2025-2026 لدراسة البطاقة و اظهار نتائجها في اقرب وقت ممكن.</p>
                <p><strong>نوع القبول في السنة التحضيرية:</strong> عام</p>
                <p><strong>الفئة التي كان بها الطالب:</strong> الفئة السادسة عشر (16)</p>
                <hr>
                ${practicalsTableHTML}
                <h4>الدرجات النهائية والمعدلات:</h4>
                ${gradesTableHTML}
                ${averagesTable}
                <hr>
                <h4>الرغبات المسجلة:</h4>
                ${desiresTableHTML}
                <hr>
                <div class="card-footer signatures">
                    <div><p>توقيع مدير شؤون الطلاب</p><img src="ass.png" alt="توقيع"><p>(محمود علي أحمد)</p></div>
                    <div><p>توقيع مدير الامتحانات</p><img src="sss.png" alt="توقيع"><p>(رياض جميل ابراهيم)</p></div>
                    <div><p>توقيع مدير القبول</p><img src="uss.jpeg" alt="توقيع"><p>(هند عبدالله حبيب)</p></div>
                </div>
                <hr>
                 <p>رقم البطاقة: ${generateRandomCode(8)} | تاريخ الطباعة: ${printDateTime} | رقم الأرشيف: ${generateRandomCode(3)}</p>
            `;
        } else if (type === 'final') {
             const finalResult = JSON.parse(sessionStorage.getItem('finalResult'));
             let resultStatement = '';
             if (finalResult && !finalResult.rejected) {
                 resultStatement = `بعد دراسة ملف الطالب تم قبوله في كلية (${finalResult.name.split('-')[0].trim()}) في جامعة (${finalResult.city}) – نوع القبول (عام).`;
             } else {
                  resultStatement = `بعد دراسة ملف الطالب، لم يتم قبوله في أي من الرغبات المسجلة.`;
             }

            cardContent = `
                <div class="card-header">
                    <h3>وزارة التعليم العالي و البحث العلمي</h3>
                    <p>السنة التحضيرية في الكليات الطبية – جامعة حمص</p>
                    <h4>بطاقة مفاضلة فرز السنة التحضيرية للعام 2025-2026 (النتيجة النهائية)</h4>
                    <p><strong>حالة الطالب: ${studentStatus}</strong></p>
                </div>
                 <hr>
                <p><strong>رقم الطلب:</strong> ${requestNumber}</p>
                 <hr>
                ${studentInfoTable}
                <hr>
                <p><strong>نوع القبول في السنة التحضيرية:</strong> عام | <strong>الفئة:</strong> السادسة عشر (16)</p>
                <hr>
                ${practicalsTableHTML}
                ${gradesTableHTML}
                ${averagesTable}
                <hr>
                <h4>الرغبات المسجلة:</h4>
                ${desiresTableHTML}
                <hr>
                <div class="final-result"><strong>النتيجة النهائية:</strong> ${resultStatement}</div>
                <hr>
                <div class="card-footer signatures">
                     <div><p>توقيع مدير شؤون الطلاب</p><img src="ass.png" alt="توقيع"><p>(محمود علي أحمد)</p></div>
                </div>
                 <p>رقم البطاقة: ${generateRandomCode(8)} | تاريخ الطباعة: ${printDateTime}</p>
            `;
        }

        const newWindow = window.open('', '_blank');
        newWindow.document.write(`
            <html>
                <head>
                    <title>بطاقة المفاضلة</title>
                    <link href="https://fonts.googleapis.com/css2?family=Libre+Barcode+39&display=swap" rel="stylesheet">
                    <style>
                        body { font-family: Tahoma, sans-serif; direction: rtl; margin: 0; padding: 20px; background-color: #fff; color: #000; }
                        .printable-card-container { width: 210mm; min-height: 297mm; padding: 20px; margin: auto; border: 3px solid #000; }
                        h3, h4, p { margin: 5px 0; }
                        .card-header { text-align: center; margin-bottom: 15px; }
                        hr { border: none; border-top: 2px solid #000; margin: 15px 0; }
                        .card-table { width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 12px; }
                        .card-table th, .card-table td { border: 1px solid #000; padding: 6px; text-align: right; }
                        .card-footer { text-align: center; margin-top: 20px; }
                        .signatures { display:flex; justify-content: space-around; text-align:center; }
                        .signatures img { width: 80px; height: 80px; }
                        .signatures p { font-size: 12px; margin: 2px 0; }
                        .final-result { text-align:center; font-weight: bold; font-size: 1.1em; padding: 10px; border: 1px solid black;}
                        .print-button { margin: 20px; padding: 10px 20px; font-size: 16px; cursor: pointer; }
                         @media print { .print-button { display: none; } }
                    </style>
                </head>
                <body>
                    <div class="printable-card-container">
                        ${cardContent}
                    </div>
                    <div style="text-align:center;">
                        <button class="print-button" onclick="window.print()">طباعة البطاقة</button>
                    </div>
                </body>
            </html>
        `);
        newWindow.document.close();
    };


    // --- INITIALIZATION & EVENT LISTENERS ---
    
    // Page navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = e.target.getAttribute('data-page');
            showPage(pageId);
            sideNav.style.right = '-250px'; // Close nav on link click
        });
    });

    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetPage = button.getAttribute('data-target');
            showPage(targetPage);
        });
    });

    prevButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetPage = button.getAttribute('data-target');
            showPage(targetPage);
        });
    });

    // Modal closing
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            messageModal.style.display = 'none';
            stepsModal.style.display = 'none';
            notificationsModal.style.display = 'none';
            affairsLoginModal.style.display = 'none';
        });
    });

    window.onclick = (event) => {
        if (event.target == messageModal || event.target == stepsModal || event.target == notificationsModal || event.target == affairsLoginModal) {
            event.target.style.display = "none";
        }
    }

    // Header icons
    stepsIcon.addEventListener('click', () => stepsModal.style.display = 'block');
    notificationsIcon.addEventListener('click', () => {
        notificationsModal.style.display = 'block';
        notificationDot.style.display = 'none'; // Hide dot when opened
    });

    // Side menu toggle
    menuButton.addEventListener('click', () => sideNav.style.right = '0');
    closeNavBtn.addEventListener('click', () => sideNav.style.right = '-250px');
    
    // Theme toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });

    // Check for saved theme
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        const icon = themeToggle.querySelector('i');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
    
    // Load data and show the first page on start
    loadData();
    showPage('welcomePage');
});