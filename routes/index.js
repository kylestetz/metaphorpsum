const Sentencer = require('sentencer');
const randy = require('randy');

// parse a count from the URL, falling back to `fallback` when it's missing or
// invalid, and capping it at `max` so requests stay below our limits.
function count(input, fallback, max) {
  const n = parseInt(input, 10);
  if (isNaN(n) || n < 1) return fallback;
  return Math.min(n, max);
}

// send plain text, or {"text": ...} when ?format=json is given.
function sendText(req, res, text) {
  if (req.query.format === 'json') return res.json({ text: text });
  res.type('text/plain').send(text);
}

// ----------------------------------------------------------------------
//                                ROUTES
// ----------------------------------------------------------------------

module.exports = function(app) {

  // -------------------------------------------------------------- INDEX
  app.get('/', function(req, res) {
    res.render('index', { sentences: generate(4) });
  });

  // ---------------------------------------------------------- SENTENCES
  app.get('/sentences/:number', function(req, res) {
    sendText(req, res, generate(count(req.params.number, 4, 999)));
  });

  // --------------------------------------------------------- PARAGRAPHS
  app.get('/paragraphs/:paragraphs{/:sentences}', function(req, res) {
    const numberOfParagraphs = count(req.params.paragraphs, 2, 20);
    const fixedSentences = count(req.params.sentences, undefined, 50);
    const pTags = !!req.query.p;

    const paragraphs = [];
    for (let i = 0; i < numberOfParagraphs; i++) {
      const text = generate(fixedSentences || randy.randInt(3, 6));
      paragraphs.push(pTags ? '<p>' + text + '</p>' : text);
    }

    sendText(req, res, paragraphs.join('\n\n'));
  });
};

// generate a string of sentences separated by spaces.
function generate(numberOfSentences) {
  const sentences = [];
  for (let i = 0; i < numberOfSentences; i++) {
    sentences.push(capitalizeFirstLetter(randomStartingPhrase() + makeSentenceFromTemplate()) + '.');
  }
  return sentences.join(' ');
}

// ----------------------------------------------------------------------
//                      TEMPLATES & CONVENIENCE F()s
// ----------------------------------------------------------------------

function makeSentenceFromTemplate() {
  return Sentencer.make( randy.choice(sentenceTemplates) );
}

function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// returns a starting phrase about a third of the time, otherwise it's empty
function randomStartingPhrase() {
  if(Math.random() < 0.33) {
    return randy.choice(phrases);
  }
  return "";
}

// style guide: no periods, no first capital letters.
var sentenceTemplates = [
  "the {{ noun }} is {{ a_noun }}",
  "{{ a_noun }} is {{ an_adjective }} {{ noun }}",
  "the first {{ adjective }} {{ noun }} is, in its own way, {{ a_noun }}",
  "their {{ noun }} was, in this moment, {{ an_adjective }} {{ noun }}",
  "{{ a_noun }} is {{ a_noun }} from the right perspective",
  "the literature would have us believe that {{ an_adjective }} {{ noun }} is not but {{ a_noun }}",
  "{{ an_adjective }} {{ noun }} is {{ a_noun }} of the mind",
  "the {{ adjective }} {{ noun }} reveals itself as {{ an_adjective }} {{ noun }} to those who look",
  "authors often misinterpret the {{ noun }} as {{ an_adjective }} {{ noun }}, when in actuality it feels more like {{ an_adjective}} {{ noun }}",
  "we can assume that any instance of {{ a_noun }} can be construed as {{ an_adjective }} {{ noun }}",
  "they were lost without the {{ adjective }} {{ noun }} that composed their {{ noun }}",
  "the {{ adjective }} {{ noun }} comes from {{ an_adjective }} {{ noun }}",
  "{{ a_noun }} can hardly be considered {{ an_adjective }} {{ noun }} without also being {{ a_noun }}",
  "few can name {{ an_adjective }} {{ noun }} that isn't {{ an_adjective }} {{ noun }}",
  "some posit the {{ adjective }} {{ noun }} to be less than {{ adjective }}",
  "{{ a_noun }} of the {{ noun }} is assumed to be {{ an_adjective }} {{ noun }}",
  "{{ a_noun }} sees {{ a_noun }} as {{ an_adjective }} {{ noun }}",
  "the {{ noun }} of {{ a_noun }} becomes {{ an_adjective }} {{ noun }}",
  "{{ a_noun }} is {{ a_noun }}'s {{ noun }}",
  "{{ a_noun }} is the {{ noun }} of {{ a_noun }}",
  "{{ an_adjective }} {{ noun }}'s {{ noun }} comes with it the thought that the {{ adjective }} {{ noun }} is {{ a_noun }}",
  "{{ nouns }} are {{ adjective }} {{ nouns }}",
  "{{ adjective }} {{ nouns }} show us how {{ nouns }} can be {{ nouns }}",
  "before {{ nouns }}, {{ nouns }} were only {{ nouns }}",
  "those {{ nouns }} are nothing more than {{ nouns }}",
  "some {{ adjective }} {{ nouns }} are thought of simply as {{ nouns }}",
  "one cannot separate {{ nouns }} from {{ adjective }} {{ nouns }}",
  "the {{ nouns }} could be said to resemble {{ adjective }} {{ nouns }}",
  "{{ an_adjective }} {{ noun }} without {{ nouns }} is truly a {{ noun }} of {{ adjective }} {{ nouns }}"
];

// partial phrases to start with. Capitalized.
var phrases = [
  "To be more specific, ",
  "In recent years, ",
  "However, ",
  "Some assert that ",
  "If this was somewhat unclear, ",
  "Unfortunately, that is wrong; on the contrary, ",
  "This could be, or perhaps ",
  "This is not to discredit the idea that ",
  "We know that ",
  "It's an undeniable fact, really; ",
  "Framed in a different way, ",
  "What we don't know for sure is whether or not ",
  "As far as we can estimate, ",
  "The zeitgeist contends that ",
  "Though we assume the latter, ",
  "Far from the truth, ",
  "Extending this logic, ",
  "Nowhere is it disputed that ",
  "In modern times ",
  "In ancient times ",
  "Recent controversy aside, "
];
