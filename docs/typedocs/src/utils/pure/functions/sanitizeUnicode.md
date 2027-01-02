[**@sv443/betterytm**](../../../../README.md)

***

[@sv443/betterytm](../../../../modules.md) / [src/utils/pure](../README.md) / sanitizeUnicode

# Function: sanitizeUnicode()

> **sanitizeUnicode**(`str`): `string`

Defined in: [src/utils/pure.ts:146](https://github.com/Sv443/BetterYTM/blob/9694c4d782b8b0f9a73aca0863e313874c199ef8/src/utils/pure.ts#L146)

Replaces all sorts of wacky Unicode variants with the regular ASCII variant if possible.  
Supports the following character types:
- `'`: curly/angle/low-9 quotes, primes, turned commas and fullwidth/modifier variants used as apostrophes.
- `"`: curly/angle/low-9 double quotes, double primes, fullwidth and CJK corner-bracket-style quotation marks.
- `,`: fullwidth, ideographic, Arabic and small-form commas.
- `.`: fullwidth, ideographic, Arabic, small-form periods and the "one dot leader".
- ` `: non-breaking, en/em quad, en/em/three/four/six-per-em, figure, punctuation, thin, hair, narrow no-break, medium mathematical and ideographic space separators.
- `(removed)`: soft hyphen, Mongolian vowel separator, Arabic letter mark, zero-width space/non-joiner/joiner, LTR/RTL marks, word joiner, invisible math operators, variation selectors, interlinear annotation chars and the BOM/zero-width no-break space.

## Parameters

### str

`string`

## Returns

`string`
