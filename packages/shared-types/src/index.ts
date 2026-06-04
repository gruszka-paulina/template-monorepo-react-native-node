import { z } from 'zod';

export const MongoIdSchema = z
	.string()
	.regex(
		/^[0-9a-fA-F]{24}$/,
		'Niepoprawny format identyfikatora bazy danych',
	);

export type MongoId = z.infer<typeof MongoIdSchema>;

export const UserSchema = z.object({
	_id: MongoIdSchema,
	email: z.email('Niepoprawny format adresu e-mail'),
	createdAt: z.string(),
	updatedAt: z.string().optional(),
});

export type User = z.infer<typeof UserSchema>;

export const LoginInputSchema = z.object({
	email: z.email('Wpisz poprawny adres e-mail'),
	password: z.string().min(1, 'Hasło jest wymagane'),
});

export type LoginInput = z.infer<typeof LoginInputSchema>;

export const UpdatePasswordInputSchema = z
	.object({
		currentPassword: z.string().min(1, 'Stare hasło jest wymagane'),
		newPassword: z.string().min(8, 'Nowe hasło musi mieć minimum 8 znaków'),
		confirmNewPassword: z
			.string()
			.min(8, 'Potwierdzenie hasła jest wymagane'),
	})
	.refine((data) => data.newPassword === data.confirmNewPassword, {
		message: 'Hasła muszą być identyczne',
		path: ['confirmNewPassword'],
	});

export type UpdatePasswordInput = z.infer<typeof UpdatePasswordInputSchema>;

export const RegisterInputSchema = z
	.object({
		firstName: z.string().min(2, 'Imię musi mieć minimum 2 znaki'),
		lastName: z.string().min(2, 'Nazwisko musi mieć minimum 2 znaki'),
		email: z.email({ message: 'Wpisz poprawny adres e-mail' }),
		password: z.string().min(8, 'Hasło musi mieć minimum 8 znaków'),
		confirmPassword: z.string().min(1, 'Potwierdzenie hasła jest wymagane'),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Hasła muszą być identyczne',
		path: ['confirmPassword'],
	});

export type RegisterInput = z.infer<typeof RegisterInputSchema>;

export const ForgotPasswordSchema = z.object({
	email: z.email('Wprowadź poprawny adres e-mail'),
});

export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;

export const ResetPasswordSchema = z
	.object({
		password: z.string().min(8, 'Hasło musi mieć minimum 8 znaków'),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Hasła muszą być identyczne',
		path: ['confirmPassword'],
	});

export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;

export const CollectionQuerySchema = z.object({
	page: z
		.string()
		.optional()
		.transform((val) => (val ? parseInt(val, 10) : 1)),
	limit: z
		.string()
		.optional()
		.transform((val) => (val ? parseInt(val, 10) : 10)),
	search: z.string().optional(),
	sortBy: z.string().optional(),
	sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type CollectionQuery = z.infer<typeof CollectionQuerySchema>;

export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(
	itemSchema: T,
) =>
	z.object({
		data: z.array(itemSchema),
		meta: z.object({
			total: z.number(),
			page: z.number(),
			lastPage: z.number(),
			limit: z.number(),
		}),
	});

export const ApiErrorSchema = z.object({
	message: z.string(),
	statusCode: z.number(),
	errors: z.record(z.string(), z.array(z.string())).optional(),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;
