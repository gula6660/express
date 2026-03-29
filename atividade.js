const express = require("express");
const app = express();
const port = 8080;

app.use((req, res, next) => {
	console.log("Request", req.originalUrl);
	next();
});

for (route of ['/', '/about', '/data', '/users', '/users/signup']) {
	app.get(route, (req, res) => {
		res.send(req.originalUrl);
	});
}

app.post('/data', (req, res) => {
		res.send(req.originalUrl);
});

app.get('/users/signin', (req, res) => {
	res.redirect('/users/signup');
});

app.get('/users/signin/:userid', (req, res) => {
	res.send('(' + req.originalUrl + ') ' + "Bem-vindo, "+ req.params.userid);
});

app.get('/users/:userid', (req, res) => {
	res.send('(' + req.originalUrl + ') ' + "Bem-vindo, "+ req.params.userid);
});

app.listen(port, () => {
	console.log("Hospedado em http://localhost:8080");
});