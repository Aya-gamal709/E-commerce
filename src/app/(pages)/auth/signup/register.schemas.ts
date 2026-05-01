import * as zod from 'zod'
export const registerSchema = zod.object({
    name: zod.string("Name must be Text")
        .nonempty("Name is required")
        .min(3, "Name must be at least 3 characters")
        .max(13, "Name must be Maximum 13 characters"),
    email: zod.email("Email isn't in formate").nonempty("Email is required"),
    password: zod.string().nonempty().regex(/^(?=.*\d)(?=.*[#$@!%&*?])[A-Za-z\d#$@!%&*?]{8,}$/, `1] Min 1 special character.
            2] Min 1 number.
            3] Min 8 characters or More`),
    rePassword: zod.string().nonempty().regex(/^(?=.*\d)(?=.*[#$@!%&*?])[A-Za-z\d#$@!%&*?]{8,}$/, `1] Min 1 special character.
            2] Min 1 number.
            3] Min 8 characters or More`),
    phone: zod.string().nonempty("Phone is required").regex(/01[0125][0-9]{8}/, "Phone must be an Egyptian number"),
}).refine(function(value) {
    return value.password === value.rePassword
}, { error: "Passwords are't match", path: ['password']})
