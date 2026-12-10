import type { UserRow, UserRole, UserStatus, Department } from "./types";

const FIRST_NAMES = [
    "James", "Mary", "Robert", "Patricia", "John", "Jennifer", "Michael", "Linda", "David", "Elizabeth",
    "William", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Christopher", "Karen",
    "Charles", "Nancy", "Daniel", "Lisa", "Matthew", "Betty", "Anthony", "Margaret", "Mark", "Sandra",
    "Donald", "Ashley", "Steven", "Kimberly", "Paul", "Emily", "Andrew", "Donna", "Joshua", "Michelle",
    "Kenneth", "Dorothy", "Kevin", "Carol", "Brian", "Amanda", "George", "Melissa", "Edward", "Deborah",
    "Ronald", "Stephanie", "Timothy", "Rebecca", "Jason", "Sharon", "Jeffrey", "Laura", "Ryan", "Cynthia",
    "Jacob", "Kathleen", "Gary", "Amy", "Nicholas", "Angela", "Eric", "Shirley", "Jonathan", "Anna",
    "Stephen", "Brenda", "Larry", "Pamela", "Justin", "Emma", "Scott", "Nicole", "Brandon", "Helen",
    "Benjamin", "Samantha", "Samuel", "Katherine", "Gregory", "Christine", "Alexander", "Debra", "Patrick", "Rachel",
    "Frank", "Catherine", "Raymond", "Carolyn", "Jack", "Janet", "Dennis", "Ruth", "Jerry", "Maria",
    "Tyler", "Heather", "Aaron", "Diane", "Jose", "Virginia", "Adam", "Julie", "Nathan", "Joyce",
    "Zachary", "Victoria", "Walter", "Olivia", "Kyle", "Kelly", "Harold", "Christina", "Carl", "Joan",
    "Arthur", "Evelyn", "Gerald", "Lauren", "Roger", "Judith", "Keith", "Megan", "Jeremy", "Cheryl",
    "Terry", "Andrea", "Lawrence", "Hannah", "Sean", "Jacqueline", "Christian", "Martha", "Albert", "Gloria",
    "Joe", "Teresa", "Austin", "Ann", "Willie", "Kathryn", "Ethan", "Abigail", "Bruce", "Sara",
    "Billy", "Janice", "Bryan", "Jean", "Ralph", "Alice", "Roy", "Madison", "Jordan", "Doris",
    "Dylan", "Judy", "Eugene", "Grace", "Wayne", "Denise", "Alan", "Amber", "Juan", "Marilyn",
    "Gabriel", "Beverly", "Randy", "Julia", "Vincent", "Theresa", "Russell", "Alice", "Louis", "Marie",
    "Philip", "Diana", "Bobby", "Brittany", "Johnny", "Natalie", "Bradley", "Rose", "Jesse", "Danielle"
];

const LAST_NAMES = [
    "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
    "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
    "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson",
    "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores",
    "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts",
    "Gomez", "Phillips", "Evans", "Turner", "Diaz", "Parker", "Cruz", "Edwards", "Collins", "Reyes",
    "Stewart", "Morris", "Morales", "Murphy", "Cook", "Rogers", "Gutierrez", "Ortiz", "Morgan", "Cooper",
    "Peterson", "Bailey", "Reed", "Kelly", "Howard", "Ramos", "Kim", "Cox", "Ward", "Richardson",
    "Watson", "Brooks", "Chavez", "Wood", "James", "Bennett", "Gray", "Mendoza", "Ruiz", "Hughes",
    "Price", "Alvarez", "Castillo", "Sanders", "Patel", "Myers", "Long", "Ross", "Foster", "Jimenez"
];

const ROLES: UserRole[] = ["Admin", "Editor", "Viewer", "Manager", "Developer"];
const STATUSES: UserStatus[] = ["Active", "Inactive", "Pending", "Suspended"];
const DEPARTMENTS: Department[] = ["Engineering", "Marketing", "Sales", "HR", "Finance", "Operations", "Design"];

const NOTES_TEMPLATES = [
    "Regular user, no issues reported.",
    "Frequent contributor to team projects.",
    "Requires additional training on new features.",
    "Key stakeholder for Q3 initiatives.",
    "Recently promoted, adjusting to new responsibilities.",
    "Part-time contractor, limited access.",
    "On extended leave until next quarter.",
    "Security clearance level 2.",
    "Mentoring junior team members.",
    "Leading the migration project.",
    "Pending 2FA setup.",
    "Access review scheduled for next month.",
    "High storage usage - monitoring.",
    "New hire - onboarding in progress.",
    "Team lead for frontend development."
];

function createSeededRandom(initialSeed: number) {
    let seed = initialSeed;
    return function seededRandom(): number {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    };
}

function randomElement<T>(array: T[], random: () => number): T {
    return array[Math.floor(random() * array.length)];
}

function randomInt(min: number, max: number, random: () => number): number {
    return Math.floor(random() * (max - min + 1)) + min;
}

function randomDate(start: Date, end: Date, random: () => number): string {
    const date = new Date(start.getTime() + random() * (end.getTime() - start.getTime()));
    return date.toISOString().split("T")[0];
}

function generateAvatarUrl(firstName: string, lastName: string): string {
    const seed = `${firstName.toLowerCase()}-${lastName.toLowerCase()}`;
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
}

export async function generateUsers(count: number): Promise<{ data: UserRow[]; isLoading: boolean }> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users: UserRow[] = [];
    const now = new Date("2026-01-01T00:00:00.000Z");
    const twoYearsAgo = new Date(now.getFullYear() - 2, now.getMonth(), now.getDate());
    const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

    const random = createSeededRandom(42);

    for (let i = 1; i <= count; i++) {
        const firstName = randomElement(FIRST_NAMES, random);
        const lastName = randomElement(LAST_NAMES, random);
        const role = randomElement(ROLES, random);
        const status = randomElement(STATUSES, random);
        const department = randomElement(DEPARTMENTS, random);
        const hireDate = randomDate(twoYearsAgo, oneYearAgo, random);
        const lastLogin = status === "Active" ? randomDate(new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000), now, random) : randomDate(twoYearsAgo, oneYearAgo, random);
        const loginCount = status === "Active" ? randomInt(10, 500, random) : randomInt(0, 50, random);
        const storageUsedMB = randomInt(100, 5000, random);
        const storageLimitMB = randomElement([5120, 10240, 20480, 51200], random);
        const isTwoFactorEnabled = random() > 0.3;
        const notes = randomElement(NOTES_TEMPLATES, random);

        users.push({
            id: i,
            firstName,
            lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@company.com`,
            role,
            status,
            department,
            hireDate,
            lastLogin,
            loginCount,
            avatarUrl: generateAvatarUrl(firstName, lastName),
            isTwoFactorEnabled,
            storageUsedMB,
            storageLimitMB,
            notes
        });
    }

    return { data: users, isLoading: false };
}

export function calculateStats(users: UserRow[]) {
    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.status === "Active").length;
    const inactiveUsers = users.filter(u => u.status === "Inactive").length;
    const pendingUsers = users.filter(u => u.status === "Pending").length;
    const totalStorageUsedGB = users.reduce((sum, u) => sum + u.storageUsedMB, 0) / 1024;

    return {
        totalUsers,
        activeUsers,
        inactiveUsers,
        pendingUsers,
        totalStorageUsedGB: Math.round(totalStorageUsedGB * 10) / 10
    };
}