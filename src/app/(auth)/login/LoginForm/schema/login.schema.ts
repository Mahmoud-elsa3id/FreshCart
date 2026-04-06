import * as zod from 'zod'

export const loginSchema = zod.object({
   
    email: zod.string().nonempty('field is required').email('invalid email'),
    password: zod.string().nonempty('field is required').regex(
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/,
        'requires a minimum of 8 characters, including at least one uppercase letter, one lowercase letter, one digit, and one special character'
    ),
    
})
export type loginSchemaType = zod.infer<typeof loginSchema>