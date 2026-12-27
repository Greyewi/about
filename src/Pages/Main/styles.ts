import styled, { css, keyframes } from 'styled-components'
import {variables, H2} from '../../styles'
import { Phase } from '../../Hooks/usePrintText'

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
`

export const Cursor = styled.span<{ $phase: Phase }>`
  display: inline-block;
  width: 0.55em;
  height: 1em;
  background: ${variables.glow10Color};
  vertical-align: text-bottom;
  margin-left: 2px;
  ${({ $phase }) => $phase === 'idle' && css`
    animation: ${blink} 1s step-end 2;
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
    margin: 10px 0 48px 13%;
    line-height: 20px;

    @media (max-width: 768px) {
      margin: 10px ${variables.mobileGutter} 48px;
    }
`

// The page's h1, rendered as the first line of the description.
export const Headline = styled.h1`
    font: inherit;
    margin: 0;
`

// Plain links to the main service pages and latest articles, so they are one click from the home page.
export const Links = styled.nav`
    display: flex;
    flex-wrap: wrap;
    gap: 32px 64px;
    margin: 0 0 128px 13%;
    line-height: 24px;

    h2 {
      color: ${variables.glow10Color};
      font-size: 16px;
      font-weight: 500;
      margin: 0 0 8px 0;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      max-width: 44ch;
    }

    a {
      color: ${variables.text20Color};
    }

    a:hover {
      color: ${variables.glow20Color};
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      margin: 0 ${variables.mobileGutter} 128px;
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