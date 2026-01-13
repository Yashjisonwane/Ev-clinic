// Dummy user data for authentication
export const dummyUsers = [
    {
        id: 1,
        email: "superadmin@ev.com",
        password: "admin123",
        name: "Super Admin",
        role: "super_admin",
        clinics: [1, 2, 3]
    },
    {
        id: 2,
        email: "admin@husri.com",
        password: "admin123",
        name: "Husri Admin",
        role: "clinic_admin",
        clinics: [1, 2]
    },
    {
        id: 3,
        email: "admin@skaf.com",
        password: "admin123",
        name: "Skaf Admin",
        role: "clinic_admin",
        clinics: [3]
    },
    {
        id: 4,
        email: "reception@husri.com",
        password: "reception123",
        name: "Sarah Johnson",
        role: "reception",
        clinics: [1]
    },
    {
        id: 5,
        email: "doctor@husri.com",
        password: "doctor123",
        name: "Dr. Ahmed Khan",
        role: "doctor",
        clinics: [1, 3]
    }
];

export const findUserByCredentials = (email, password) => {
    return dummyUsers.find(
        user => user.email === email && user.password === password
    );
};
