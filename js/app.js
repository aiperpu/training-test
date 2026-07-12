// Unipet State & Storage Management

// Define default mock pets
const DEFAULT_PETS = [
    {
        id: "pet-1",
        name: "Luna",
        species: "dog",
        breed: "Samoyed",
        gender: "female",
        age: "2 years",
        birthday: "2024-05-12",
        weight: 22.5,
        status: "Healthy",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBArxk-YP4bLVVqO_5m2lByt-SJCqN04b7TTZJhwPlOZ073_KLCWgIXinJFvT2hHKvcKTIkoD0pjWGwKGN-uNaimjE8ANauDKWTprGnRfy_FTRJBBD99D7OXvP0XDjv1oAa4iLENwk8EFwtw30yd9R4kJscbJppBAE7Cu-qtrOLNQaUYv1npYDDxWfp8n40qv2yCCkwDuWZDgTt_cTflP-YtmQzhIWqM-PSaTooUGlnIfH7R2CYCMQ47w",
        healthNotes: "Active, friendly, loves outdoor walks. No allergies.",
        vaccines: [
            { id: "v-1", name: "Rabies Vaccine", date: "2026-01-15", nextDate: "2027-01-15", status: "Completed" },
            { id: "v-2", name: "DHPP (Distemper)", date: "2026-03-10", nextDate: "2027-03-10", status: "Completed" },
            { id: "v-3", name: "Vaccine Booster", date: "", nextDate: "2026-05-12", status: "Upcoming" }
        ],
        weightHistory: [
            { date: "Nov", value: 18.0 },
            { date: "Dec", value: 19.5 },
            { date: "Jan", value: 20.8 },
            { date: "Feb", value: 21.5 },
            { date: "Mar", value: 22.0 },
            { date: "Apr", value: 22.5 }
        ]
    },
    {
        id: "pet-2",
        name: "Oliver",
        species: "cat",
        breed: "Ginger Tabby",
        gender: "male",
        age: "4 years",
        birthday: "2022-08-20",
        weight: 4.5,
        status: "Check-up Due",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWIG5-O2UWrQWeqow8LapxIx86kBDC0S9h38RArl2pk0YtHkGSxHcfbUQM0vf8ahUO1Fd_p9BbkQvYFoMtdJZ3l8vDWXm5x5NfK4czykDuE4L26iTBuFllkh5dc8rJltlG5HFJIdnvC7VRd5xa60ImUvvbpm9v8ni43l2yi6fbrGsp7LNjpdet9d5tT9gVC-ouZUYGbmTdxMbL1BRogFixNGp66wlR51HlcpLnPC3nuGzvgOaL6zVgTA",
        healthNotes: "Slight dental tartar. Mild chicken protein sensitivity.",
        vaccines: [
            { id: "v-4", name: "FVRCP (Feline Distemper)", date: "2025-09-05", nextDate: "2026-09-05", status: "Completed" },
            { id: "v-5", name: "Annual Dental Cleaning", date: "", nextDate: "2026-08-24", status: "Overdue" }
        ],
        weightHistory: [
            { date: "Nov", value: 4.2 },
            { date: "Dec", value: 4.3 },
            { date: "Jan", value: 4.5 },
            { date: "Feb", value: 4.4 },
            { date: "Mar", value: 4.5 },
            { date: "Apr", value: 4.5 }
        ]
    },
    {
        id: "pet-3",
        name: "Bella",
        species: "dog",
        breed: "Beagle",
        gender: "female",
        age: "6 months",
        birthday: "2026-01-10",
        weight: 8.2,
        status: "In Treatment",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGybRyAcEDCtGhwu2wAu22K8afsk-wsVtGlcoNnU2yIxRlWzCREPiNudUU_pbFh8YDHmITGYN3mujFK8vvMSzvt706-iqtXxfOmdYdmnguD5YWdqw0TSJ4PpxXAouBXBvmgK1P5kXIbxx7UQdwHW2w8H4rQqTzHtdxlKW5HAmv25R6D-FeEcWi6gUfLnfmFj0wuyI2bQNb0BvPPlaxKdZ0fK0TRFyGmgidqaMXB7066eDA8vQ-kf9jiw",
        healthNotes: "Undergoing deworming schedule. Very energetic, loves treats.",
        vaccines: [
            { id: "v-6", name: "Puppy Vaccination (1st dose)", date: "2026-03-01", nextDate: "", status: "Completed" },
            { id: "v-7", name: "Deworming Medication", date: "", nextDate: "2026-07-13", status: "Upcoming" }
        ],
        weightHistory: [
            { date: "Feb", value: 4.5 },
            { date: "Mar", value: 5.8 },
            { date: "Apr", value: 6.9 },
            { date: "May", value: 7.5 },
            { date: "Jun", value: 8.0 },
            { date: "Jul", value: 8.2 }
        ]
    },
    {
        id: "pet-4",
        name: "โมจิ (Mochi)",
        species: "dog",
        breed: "ซามอยด์ (Samoyed)",
        gender: "female",
        age: "2 ปี 4 เดือน",
        birthday: "2024-03-12",
        weight: 22.5,
        status: "Healthy",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXSQfc5VVw-zLivNRCL1v3uVZzkTNN6qkVrDp_3Qy2l9LndVf925YwRxZVyl7sVUmjNsWp4etxEVPmnej8DegMY1F7OyuA6Z-v3RSdlf7Q16Exnz22_ACP7bxOEk3r39YQKRdGEMYQwATLjgkw4U7bVvshwal8d5P3ysKwWlG63F9nTxyNO-4aiKnsnisA7wBzxYDHPzp1D85aKSSOMVTuCSqRnw_F6r5qnIVWh90zOznrPvroWSXbjQ",
        healthNotes: "สุขภาพร่างกายแข็งแรงดี ขนสวยเงางาม ไม่มีประวัติการแพ้ยา",
        vaccines: [
            { id: "v-8", name: "วัคซีนรวม 5 โรค (DHPP)", date: "2026-02-10", nextDate: "2027-02-10", status: "Completed" },
            { id: "v-9", name: "วัคซีนป้องกันโรคพิษสุนัขบ้า (Rabies)", date: "2026-03-12", nextDate: "2027-03-12", status: "Completed" },
            { id: "v-10", name: "วัคซีนไข้หัดสุนัข (Booster)", date: "", nextDate: "2026-05-15", status: "Upcoming" }
        ],
        weightHistory: [
            { date: "พ.ย.", value: 19.2 },
            { date: "ธ.ค.", value: 20.0 },
            { date: "ม.ค.", value: 21.1 },
            { date: "ก.พ.", value: 21.8 },
            { date: "มี.ค.", value: 22.2 },
            { date: "เม.ย.", value: 22.5 }
        ]
    }
];

const DEFAULT_APPOINTMENTS = [
    {
        id: "app-1",
        petId: "pet-1",
        petName: "Luna",
        petImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBArxk-YP4bLVVqO_5m2lByt-SJCqN04b7TTZJhwPlOZ073_KLCWgIXinJFvT2hHKvcKTIkoD0pjWGwKGN-uNaimjE8ANauDKWTprGnRfy_FTRJBBD99D7OXvP0XDjv1oAa4iLENwk8EFwtw30yd9R4kJscbJppBAE7Cu-qtrOLNQaUYv1npYDDxWfp8n40qv2yCCkwDuWZDgTt_cTflP-YtmQzhIWqM-PSaTooUGlnIfH7R2CYCMQ47w",
        title: "Vaccine Booster",
        type: "medical_services",
        date: "2026-07-15",
        time: "09:30 AM",
        location: "City Vet Hospital",
        status: "Upcoming",
        severity: "normal"
    },
    {
        id: "app-2",
        petId: "pet-2",
        petName: "Oliver",
        petImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWIG5-O2UWrQWeqow8LapxIx86kBDC0S9h38RArl2pk0YtHkGSxHcfbUQM0vf8ahUO1Fd_p9BbkQvYFoMtdJZ3l8vDWXm5x5NfK4czykDuE4L26iTBuFllkh5dc8rJltlG5HFJIdnvC7VRd5xa60ImUvvbpm9v8ni43l2yi6fbrGsp7LNjpdet9d5tT9gVC-ouZUYGbmTdxMbL1BRogFixNGp66wlR51HlcpLnPC3nuGzvgOaL6zVgTA",
        title: "Grooming Session",
        type: "content_cut",
        date: "2026-08-24",
        time: "02:00 PM",
        location: "Puffy Fur Spa • Central Mall",
        status: "Upcoming",
        severity: "normal"
    },
    {
        id: "app-3",
        petId: "pet-3",
        petName: "Bella",
        petImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGybRyAcEDCtGhwu2wAu22K8afsk-wsVtGlcoNnU2yIxRlWzCREPiNudUU_pbFh8YDHmITGYN3mujFK8vvMSzvt706-iqtXxfOmdYdmnguD5YWdqw0TSJ4PpxXAouBXBvmgK1P5kXIbxx7UQdwHW2w8H4rQqTzHtdxlKW5HAmv25R6D-FeEcWi6gUfLnfmFj0wuyI2bQNb0BvPPlaxKdZ0fK0TRFyGmgidqaMXB7066eDA8vQ-kf9jiw",
        title: "Deworming Dosage",
        type: "medical_services",
        date: "2026-07-13",
        time: "08:00 AM",
        location: "Home Routine",
        status: "Upcoming",
        severity: "urgent"
    }
];

// Initialize database
function initDatabase() {
    if (!localStorage.getItem("unipet_pets")) {
        localStorage.setItem("unipet_pets", JSON.stringify(DEFAULT_PETS));
    }
    if (!localStorage.getItem("unipet_appointments")) {
        localStorage.setItem("unipet_appointments", JSON.stringify(DEFAULT_APPOINTMENTS));
    }
}

// Auth Management
function isLoggedIn() {
    return localStorage.getItem("unipet_logged_in") === "true";
}

function login(email, password) {
    if (email && password) {
        localStorage.setItem("unipet_logged_in", "true");
        localStorage.setItem("unipet_user_email", email);
        localStorage.setItem("unipet_user_name", "คุณสมใจ ใจดี");
        return true;
    }
    return false;
}

function logout() {
    localStorage.removeItem("unipet_logged_in");
    localStorage.removeItem("unipet_user_email");
    localStorage.removeItem("unipet_user_name");
    window.location.href = "login.html";
}

function checkAuthRedirect() {
    const path = window.location.pathname;
    const isLoginPath = path.endsWith("login.html") || path.endsWith("login") || path.includes("login.html");
    if (!isLoggedIn() && !isLoginPath) {
        window.location.href = "login.html";
    } else if (isLoggedIn() && isLoginPath) {
        window.location.href = "dashboard.html";
    }
}

// Pet CRUD
function getPets() {
    initDatabase();
    return JSON.parse(localStorage.getItem("unipet_pets"));
}

function getPet(id) {
    const pets = getPets();
    return pets.find(pet => pet.id === id);
}

function savePet(pet) {
    const pets = getPets();
    pet.id = "pet-" + Date.now();
    
    if (!pet.image) {
        if (pet.species === "dog") {
            pet.image = "https://lh3.googleusercontent.com/aida-public/AB6AXuBArxk-YP4bLVVqO_5m2lByt-SJCqN04b7TTZJhwPlOZ073_KLCWgIXinJFvT2hHKvcKTIkoD0pjWGwKGN-uNaimjE8ANauDKWTprGnRfy_FTRJBBD99D7OXvP0XDjv1oAa4iLENwk8EFwtw30yd9R4kJscbJppBAE7Cu-qtrOLNQaUYv1npYDDxWfp8n40qv2yCCkwDuWZDgTt_cTflP-YtmQzhIWqM-PSaTooUGlnIfH7R2CYCMQ47w";
        } else if (pet.species === "cat") {
            pet.image = "https://lh3.googleusercontent.com/aida-public/AB6AXuCWIG5-O2UWrQWeqow8LapxIx86kBDC0S9h38RArl2pk0YtHkGSxHcfbUQM0vf8ahUO1Fd_p9BbkQvYFoMtdJZ3l8vDWXm5x5NfK4czykDuE4L26iTBuFllkh5dc8rJltlG5HFJIdnvC7VRd5xa60ImUvvbpm9v8ni43l2yi6fbrGsp7LNjpdet9d5tT9gVC-ouZUYGbmTdxMbL1BRogFixNGp66wlR51HlcpLnPC3nuGzvgOaL6zVgTA";
        } else {
            pet.image = "https://lh3.googleusercontent.com/aida-public/AB6AXuDGybRyAcEDCtGhwu2wAu22K8afsk-wsVtGlcoNnU2yIxRlWzCREPiNudUU_pbFh8YDHmITGYN3mujFK8vvMSzvt706-iqtXxfOmdYdmnguD5YWdqw0TSJ4PpxXAouBXBvmgK1P5kXIbxx7UQdwHW2w8H4rQqTzHtdxlKW5HAmv25R6D-FeEcWi6gUfLnfmFj0wuyI2bQNb0BvPPlaxKdZ0fK0TRFyGmgidqaMXB7066eDA8vQ-kf9jiw";
        }
    }
    
    pet.vaccines = pet.vaccines || [];
    pet.weightHistory = pet.weightHistory || [
        { date: "Current", value: parseFloat(pet.weight) || 0 }
    ];
    
    pets.push(pet);
    localStorage.setItem("unipet_pets", JSON.stringify(pets));
    return pet;
}

function updatePet(id, data) {
    const pets = getPets();
    const index = pets.findIndex(pet => pet.id === id);
    if (index !== -1) {
        pets[index] = { ...pets[index], ...data };
        localStorage.setItem("unipet_pets", JSON.stringify(pets));
        return pets[index];
    }
    return null;
}

function deletePet(id) {
    const pets = getPets();
    const filtered = pets.filter(pet => pet.id !== id);
    localStorage.setItem("unipet_pets", JSON.stringify(filtered));
    
    const appointments = getAppointments();
    const filteredApps = appointments.filter(app => app.petId !== id);
    localStorage.setItem("unipet_appointments", JSON.stringify(filteredApps));
}

// Appointment Management
function getAppointments() {
    initDatabase();
    return JSON.parse(localStorage.getItem("unipet_appointments")) || [];
}

function addAppointment(app) {
    const appointments = getAppointments();
    app.id = "app-" + Date.now();
    app.status = app.status || "Upcoming";
    
    const pet = getPet(app.petId);
    if (pet) {
        app.petName = pet.name;
        app.petImage = pet.image;
    }
    
    appointments.push(app);
    localStorage.setItem("unipet_appointments", JSON.stringify(appointments));
    return app;
}

// Initialize database when app loads
initDatabase();
