// -----------------------------------------------
//   LOREM METAPHORPSUM: a generator of metaphor
// -----------------------------------------------
// created by Kyle Stetz -> kylestetz@gmail.com
// and released under the MIT license.
// -----------------------------------------------

const express = require('express');
const http = require('http');
const path = require('path');
const cors = require('cors');
const routes = require('./routes');

const app = express();

app.set('port', process.env.PORT || 3000);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.disable('x-powered-by');

app.use(cors());
routes(app);
app.use(express.static(path.join(__dirname, 'public')));

// errors: log server errors only; never send stack traces to clients.
app.use(function(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err.stack || err);
  if (res.headersSent) return req.socket.destroy();
  res.status(status).type('text/plain').send(http.STATUS_CODES[status] || 'Error');
});

app.listen(app.get('port'), function() {
  console.log('Express server listening on port ' + app.get('port'));
});
