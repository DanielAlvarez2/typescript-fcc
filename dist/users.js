const users = [
    { username: 'john_doe', role: 'member' },
    { username: 'jane_doe', role: 'admin' },
    { username: 'guest_user', role: 'guest' }
];
function fetchUserDetails(username) {
    const user = users.find(user => user.username === username);
    if (!user) {
        throw new Error(`User with username ${username} not found`);
    }
    return user;
}
export {};
