import * as zod from 'zod'

export const registerSchema = zod.object({
    name: zod.string().nonempty('field is required').min(2, 'min 2 chars').max(10, 'max 10 chars'),
    email: zod.string().nonempty('field is required').email('invalid email'),
    password: zod.string().nonempty('field is required').regex(
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/,
        'requires a minimum of 8 characters, including at least one uppercase letter, one lowercase letter, one digit, and one special character'
    ),
    rePassword: zod.string().nonempty('field is required'),
    phone: zod.string().nonempty('field is required').regex(/^01[0125]\d{8}$/, 'invalid phone number')
}).refine((data) => data.password === data.rePassword, {
    message: 'password does not match',
    path: ['rePassword']
});

export type registerSchemaType = zod.infer<typeof registerSchema>