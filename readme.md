# Metaphorpsum

A simple– if perhaps slightly pedantic– node app for generating heady metaphors. See it in action at [metaphorpsum.com](http://metaphorpsum.com).

The sentence templating engine that powers Metaphorpsum has become a node module called [Sentencer](https://github.com/kylestetz/Sentencer).

## Running it

Requires Node 22 or later.

```
npm ci
NODE_ENV=production npm start
```

The stylesheet is compiled from LESS; after editing `public/stylesheets/style.less`, run `npm run build:css` and commit the resulting `style.css`.

## API

[/paragraphs/`<numberOfParagraphs>`](http://metaphorpsum.com/paragraphs/2)

[/paragraphs/`<numberOfParagraphs>`/`<numberOfSentences>`](http://metaphorpsum.com/paragraphs/2/4)

[/sentences/`<numberOfSentences>`](http://metaphorpsum.com/sentences/4)

----------------

Metaphorpsum is MIT licensed: free as in beer. Use it as boilerplate, or just as inspiration, for your own random sentence generating!