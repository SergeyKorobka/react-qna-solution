type User = {
  id: number;
  name: string;
  city?: string;
};

const users: User[] = [
  { id: 1, name: "Alice", city: "Kyiv" },
  { id: 2, name: "Bob" },
];

let selectedUserId: number | null = null;
selectedUserId = 2;

// find повертає undefined, якщо елемент не знайдено.
function findUser(id: number): User | undefined {
  return users.find((user) => user.id === id);
}

function printUserCity(id: number): void {
  const user = findUser(id);

  if (!user) {
    console.log("User not found");
    return;
  }

  // Після перевірки тип user звужено до User.
  if (!user.city) {
    console.log(`${user.name}: city not set`);
    return;
  }

  console.log(`${user.name} lives in ${user.city}`);
}

printUserCity(1);
printUserCity(selectedUserId);
printUserCity(3);
