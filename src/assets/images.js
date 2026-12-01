import logoSvg from './logo.svg';
import heroCaminhao from './hero-caminhao.jpg';
import fachadaLimpa from './fachada-limpa.jpg';
import produtoSantaMaria from './produto-santamaria.png';
import produtoSulMontti from './produto-sulmontti.png';
import produtoDavaca from './produto-davaca.png';
import produtoDelamarie from './produto-delamarie.png';

import masterboi from './marcas/masterboi.png';
import friato from './marcas/friato.png';
import seara from './marcas/seara.png';
import aurora from './marcas/aurora.png';
import pescaf from './marcas/pescaf.png';
import luzitania from './marcas/luzitania.png';
import friboi from './marcas/friboi.png';
import natto from './marcas/natto.png';
import boibrasil from './marcas/boibrasil.png';
import perdigao from './marcas/perdigao.png';
import bomtodo from './marcas/bomtodo.png';
import valencio from './marcas/valencio.png';

export const MARCAS_LOGOS = [
  { nome: 'Masterboi', logo: masterboi },
  { nome: 'Friato', logo: friato },
  { nome: 'Seara', logo: seara },
  { nome: 'Aurora', logo: aurora },
  { nome: 'Pescaf Pescados', logo: pescaf },
  { nome: 'Luzitania Pescados', logo: luzitania },
  { nome: 'Friboi', logo: friboi },
  { nome: 'Natto', logo: natto },
  { nome: 'Boi Brasil', logo: boibrasil },
  { nome: 'Perdigão', logo: perdigao },
  { nome: 'Bom Todo', logo: bomtodo },
  { nome: 'Frigorífico Valêncio', logo: valencio },
];

export const assets = {
  logo: logoSvg,
  hero: heroCaminhao,
  fachada: fachadaLimpa,
  produtos: {
    santaMaria: produtoSantaMaria,
    sulMontti: produtoSulMontti,
    davaca: produtoDavaca,
    delamarie: produtoDelamarie,
  },
};
