"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const formatUserProfile = (user) => {
    return `${user.name} is ${user.age} years old and lives in ${user.city}.`;
};
console.log(formatUserProfile({
    name: "Adnan",
    age: 25,
    city: "Dhaka"
}));
//# sourceMappingURL=Social_Media_Profile_Formatter.js.map