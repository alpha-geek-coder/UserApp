import * as db from '../db/queries.js';

export async function getUsernames(req, res, next) {
    try {
        const usernames = await db.getAllUsernames();
        console.log('Usernames', usernames);
        res.render('index', { title: 'Homepage', users: usernames });
    } catch (err) {
        console.error('Error fetching all users', err.message);
    }
}