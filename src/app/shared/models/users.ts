// User and Address come from @alpha-tronex/quiz-shared, shared with the
// mobile app and the API. Re-exported here so existing `@models/users`
// imports keep working. Change a shape in the package, not here.
import type { User } from '@alpha-tronex/quiz-shared';
import type { Quiz } from './quiz';

export type { User, Address, UserType } from '@alpha-tronex/quiz-shared';

// Web-only wrappers (the admin screens use them; the mobile app doesn't).
export class Admin {
    id: string;
    user: User;
}

export class Student {
    id: string;
    user: User;
    quizzes: Quiz[];
}
