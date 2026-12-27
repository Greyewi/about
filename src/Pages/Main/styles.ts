import styled, { css, keyframes } from 'styled-components'
import {variables, H2} from '../../styles'
import { Phase } from '../../Hooks/usePrintText'

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
`

// Vertical step between the blocks of the page.
const BLOCK_GAP = '28px'

// A terminal block cursor, in the current text colour.
const cursorBlock = css`
  display: inline-block;
  width: 0.55em;
  height: 1em;
  background: currentColor;
  vertical-align: text-bottom;
`

// Dim green of shell prompt lines.
const promptColor = css`
  color: ${variables.glow10Color};
  opacity: 0.65;
`

export const Cursor = styled.span<{ $phase: Phase }>`
  ${cursorBlock}
  color: ${variables.glow10Color};
  margin-left: 2px;
  ${({ $phase }) => $phase === 'idle' && css`
    animation: ${blink} 1s step-end 2;
  `}
  /* Once the greeting is typed, the cursor moves to the prompt at the bottom of the page (Waiting). */
  ${({ $phase }) => $phase === 'done' && css`
    visibility: hidden;
  `}
`
import MyPhotoImport from '../../shared/images/photo.jpeg'
const MyPhoto = typeof MyPhotoImport === 'string' ? MyPhotoImport : (MyPhotoImport as {src: string}).src

// The typing animation. Decorative, so not a heading: the page's h1 is Headline below.
export const Legend = styled.div`
  color: ${variables.glow10Color};
  font-family: var(--font-display), Roboto, serif;
  /* Fixed in px, not %, so the RU heading (smaller font, no Cyrillic in
     Legend) takes the same height and the text below stays in place when
     switching languages. */
  line-height: 57px;
  font-weight: 500;
  font-size: 32px;
  margin: 100px 0 10px 13%;
  /* Invisible shadows only widen the area Chrome repaints around the text.
     Without them, erasing the intro left stray pixels above the glyphs until
     something (e.g. selecting the text) forced a repaint. */
  text-shadow: 0 -0.3em 0 transparent, 0 0.3em 0 transparent, -0.2em 0 0 transparent, 0.2em 0 0 transparent;

  .locale-ru & {
    font-size: 26px;
  }

  @media (max-width: 768px) {
    font-size: 25px;
    line-height: 45px;
    margin: 50px ${variables.mobileGutter} 10px;

    .locale-ru & {
      font-size: 20px;
    }
  }
`

export const OuterLink = styled.a.attrs((props) => ({ ...props }))`
  color: ${variables.glow20Color};
`

export const Description = styled.div`
    color: ${variables.text10Color};
    margin: ${BLOCK_GAP} 0 0 13%;
    line-height: 22px;

    @media (max-width: 768px) {
      margin: 20px ${variables.mobileGutter} 0;
    }
`

// The page's h1: the output of "$ whoami", styled as body text.
export const Headline = styled.h1`
    font: inherit;
    margin: 0;
`

export const About = styled.p`
    margin: 0;
    max-width: 84ch;

    & + & {
      margin-top: 10px;
    }
`

// A dim shell prompt line above a block ("$ whoami"), so the page reads as terminal output.
// Decorative: always rendered with aria-hidden.
export const Prompt = styled.div`
    ${promptColor}
    margin: ${BLOCK_GAP} 0 6px 0;

    &:first-child {
      margin-top: 0;
    }
`

// The same prompt inside a line of text ("$ ls " before a list heading).
export const InlinePrompt = styled.span`
    ${promptColor}
`

// Plain links to the main service pages and latest articles, so they are one click from the home page.
export const Links = styled.nav`
    display: flex;
    flex-wrap: wrap;
    gap: ${BLOCK_GAP} 72px;
    margin: ${BLOCK_GAP} 0 0 13%;
    line-height: 22px;

    h2 {
      color: ${variables.text10Color};
      font-size: inherit;
      font-weight: normal;
      margin: 0 0 6px 0;
    }

    h2 a {
      color: inherit;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      max-width: 44ch;
    }

    /* Wrapped titles stay one item: tight lines inside, a gap between items. */
    li {
      line-height: 20px;
    }

    li + li {
      margin-top: 6px;
    }

    a {
      color: ${variables.text20Color};
    }

    a:hover {
      color: ${variables.glow20Color};
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      margin: ${BLOCK_GAP} ${variables.mobileGutter} 0;
    }
`

// Last line of the page: an empty prompt with a blinking cursor, as if the terminal waits for input.
// Shown only after the greeting animation ends, so there is one cursor on screen at a time.
export const Waiting = styled.div<{ $visible: boolean }>`
    /* Keeps its place while hidden, so the page does not jump when it appears. */
    visibility: ${({ $visible }) => $visible ? 'visible' : 'hidden'};
    ${promptColor}
    margin: ${BLOCK_GAP} 0 128px 13%;
    line-height: 22px;

    i {
      ${cursorBlock}
      margin-left: 0.5ch;
      animation: ${blink} 1.2s step-end infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      i {
        animation: none;
      }
    }

    @media (max-width: 768px) {
      margin: ${BLOCK_GAP} ${variables.mobileGutter} 128px;
    }
`

export const Photo = styled.img`
    height: 126px;
    min-width: 122px;
    max-width: 122px;
    border-radius: 50%;
    background: url(${MyPhoto}) top no-repeat;
    background-size: 160px;
    border: 4px solid ${variables.glow20Color};
    margin: 0 0 5px 0;
`
export const ArticleList = styled.div`
    display: flex;
    flex-direction: column;
    color: ${variables.text10Color};
    margin: 10px 0 10px 0;
    max-width: 90vw;
`

export const Article = styled.div`
    margin:25px 0;
    border: 1px solid ${variables.text20Color};
    border-radius: 5px;
    padding: 0 15px 15px 15px;
`

export const ArticleTitle = styled(H2)`
    margin: 0;
    border-bottom: 1px solid ${variables.text20Color};
    width: calc(100% + 15px);
    position: relative;
    left: -15px;
    padding: 15px 0 15px 15px;
    background-color: ${variables.blue30Color};
`

export const ArticleBody = styled.div`
    margin: 10px 0 10px 13%;
    line-height: 20px;
`