const users = [
    { id: 1, username: 'john_doe', role: 'member' },
    { id: 2, username: 'jane_smith', role: 'contributor' },
    { id: 3, username: 'alice_jones', role: 'admin' },
    { id: 4, username: 'charlie_brown', role: 'member' },
];
function updateUser(id, updates) {
    console.log(users);
    const foundUser = users.find(user => user.id == id);
    if (!foundUser) {
        console.error('User not found');
        return;
    }
    console.log(id);
    console.log(updates);
    console.log(foundUser);
    Object.assign(foundUser, updates);
    // Find the user in the array by the id
    // Use Object.assign to update the found user in place.
    // Check MDN if you need help with using Object.assign
    console.log(users);
}
// Example updates:
updateUser(1, { username: 'new_john_doe' });
updateUser(4, { role: 'contributor' });
export {};
