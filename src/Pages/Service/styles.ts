import styled from 'styled-components'
import { variables } from '../../styles'

export const Article = styled.article`
  color: ${variables.text10Color};
  margin: 64px 0 128px 13%;
  max-width: 820px;
  line-height: 24px;

  @media (max-width: 768px) {
    margin: 32px ${variables.mobileGutter} 80px;
  }
`

export const Title = styled.h1`
  color: ${variables.glow10Color};
  font-family: var(--font-display), Roboto, serif;
  font-weight: 500;
  font-size: 28px;
  /* px, not %: RU uses a smaller font, and an equal line box keeps the page
     from shifting when switching languages. */
  line-height: 42px;
  margin: 0 0 16px 0;

  .locale-ru & {
    font-size: 24px;
    /* Press Start 2P is monospace: a space is as wide as a letter, which reads
       as a hole between words at heading size. */
    word-spacing: -0.45em;
  }

  /* Same reason: the colon sits alone in a letter-wide cell. English keeps
     its proportional font, where the colon is already narrow. */
  .locale-ru & span {
    margin: 0 -0.22em;
  }

  @media (max-width: 768px) {
    font-size: 20px;
    line-height: 30px;

    .locale-ru & {
      font-size: 16px;
    }
  }
`

export const Lead = styled.p`
  color: ${variables.text20Color};
  margin: 0 0 24px 0;
  max-width: 70ch;
`

export const SectionTitle = styled.h2`
  color: ${variables.glow20Color};
  font-size: 20px;
  font-weight: normal;
  margin: 48px 0 12px 0;
`

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
  max-width: 70ch;

  > li {
    position: relative;
    padding-left: 24px;
    margin: 8px 0;
  }

  > li::before {
    content: '>';
    position: absolute;
    left: 0;
    color: ${variables.glow10Color};
  }
`

export const Question = styled.h3`
  color: ${variables.text10Color};
  font-size: 17px;
  font-weight: normal;
  margin: 24px 0 8px 0;
`

export const Answer = styled.p`
  color: ${variables.text20Color};
  margin: 0;
  max-width: 70ch;
`

export const Cta = styled.section`
  box-sizing: border-box;
  max-width: 70ch;
  margin-top: 48px;
  padding: 24px;
  border: 1px solid ${variables.blue40Color};
  border-radius: 5px;
  background: ${variables.blue30Color};

  > h2 {
    margin-top: 0;
  }
`

export const BackLink = styled.a`
  display: inline-block;
  margin-bottom: 24px;
  color: ${variables.text20Color};

  &:hover {
    color: ${variables.glow20Color};
  }
`

// Link under a section list, e.g. to the session format block on /services.
export const MoreLink = styled.a`
  display: inline-block;
  margin: 0 0 24px 24px;
  color: ${variables.glow20Color};
`

// Anchor target: clears the fixed header when reached by #link.
export const Anchor = styled.section`
  scroll-margin-top: 96px;
`

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
  /* A bordered card needs more air under a heading than a line of text (12px). */
  margin: 24px 0 24px 0;
`

// Cards inside running text ("see also" links): full text width, one per row.
export const CardList = styled.div`
  display: grid;
  gap: 12px;
  max-width: 70ch;
  margin: 24px 0 24px 0;
`

export const Card = styled.a`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${variables.blue40Color};
  border-radius: 5px;
  background: ${variables.blue10Color};
  color: ${variables.text20Color};
  transition: border-color 0.2s, box-shadow 0.2s;

  &:hover, &:focus-visible {
    border-color: var(--accent);
    box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 25%, transparent);
    outline: none;
  }
`

export const CardBar = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: ${variables.blue30Color};
  border-bottom: 1px solid ${variables.blue40Color};

  > i {
    flex: none;
    width: 8px;
    height: 8px;
    background: ${variables.blue40Color};
  }

  > i:first-child {
    background: var(--accent);
  }

  > code {
    flex: 1;
    min-width: 0;
    margin-left: 6px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: inherit;
    font-size: 12px;
    opacity: 0.8;
  }

  > svg {
    flex: none;
  }
`

export const CardBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 16px;

  > h3 {
    margin: 0 0 8px 0;
    color: ${variables.text10Color};
    font-size: 18px;
    font-weight: normal;
    line-height: 26px;
  }

  > h3 > b {
    color: var(--accent);
    font-weight: normal;
  }

  > p {
    flex: 1;
    margin: 0 0 16px 0;
  }

  > span {
    color: var(--accent);
  }

  > span > em {
    font-style: normal;
    opacity: 0;
  }

  ${Card}:hover & > span > em, ${Card}:focus-visible & > span > em {
    opacity: 1;
    animation: card-cursor-blink 1s steps(1) infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    ${Card}:hover & > span > em, ${Card}:focus-visible & > span > em {
      animation: none;
    }
  }

  @keyframes card-cursor-blink {
    50% { opacity: 0; }
  }
`

export const PriceValue = styled.p`
  margin: 0 0 12px 0;
  color: ${variables.text10Color};
  font-size: 24px;
  line-height: 32px;
`

export const Quote = styled.blockquote`
  margin: 0 0 24px 0;
  box-sizing: border-box;
  max-width: 70ch;
  padding: 0 0 0 16px;
  border-left: 2px solid ${variables.glow20Color};

  p {
    margin: 0;
  }

  footer {
    margin-top: 4px;
    color: ${variables.text20Color};
  }
`

export const Reviews = styled.p`
  margin: 0 0 24px 0;
  color: ${variables.text20Color};

  a {
    color: ${variables.glow20Color};
    text-decoration: underline;
  }
`
