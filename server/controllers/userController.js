import * as db from '../db/queries.js';

export async function createUsernameGet(req, res, next) {
  console.log("navLinks available:", res.locals.navLinks);
  res.render("new", { title: "New User", navLinks: res.locals.navLinks });
}

export async function createUsernamePost(req, res, next) {
  console.log("username to be saved: ", req.body.username);
    const { username } = req.body;
    try {
        await db.insertUsername(username);
        res.redirect('/');
    } catch (err) {
        console.error('Error create user', err.message);
    }
}

export async function getUser(req, res, next) {
    const userId = req.params.id;
    try {
        const row = await db.getUserById(userId);
        res.render('details', { title: 'User', user: row });
    } catch (err) {
        console.error('Error getUser', err.message);
    }
}
