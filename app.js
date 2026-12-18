// -----------------------------------------------
//   LOREM METAPHORPSUM: a generator of metaphor
// -----------------------------------------------
// created by Kyle Stetz -> kylestetz@gmail.com
// and released under the MIT license.
// -----------------------------------------------

var express = require('express')
  , routes = require('./routes')
  , indexRoutes = require('./routes/index')
  , http = require('http')
  , path = require('path')
  , cors = require('cors');

var app = express();

// all environments
app.set('port', process.env.PORT || 3000);
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');
app.use(express.favicon(path.join(__dirname, 'public', 'favicon.ico')));
// you'll want to uncomment this if you're developing locally.
// app.use(express.logger('dev'));
app.use(cors());
app.use(app.router);
app.use(require('less-middleware')(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'public')));

if ('development' == app.get('env')) {
  app.use(express.errorHandler());
} else {
  app.use(function(err, req, res, next) {
    var status = err.status || 500;
    if (status >= 500) console.error(err.stack || err);
    res.statusCode = status;
    res.setHeader('Content-Type', 'text/plain');
    res.end(status >= 500 ? 'Internal Server Error' : 'Bad Request');
  });
}

require('./routes')(app);

http.createServer(app).listen(app.get('port'), function(){
  console.log('Express server listening on port ' + app.get('port'));
});
