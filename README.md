# Plataforma de estudos ADS

Plataforma pessoal de estudos de **Análise e Desenvolvimento de Sistemas**: matriz de 2.400 horas em 5 semestres e 36 disciplinas, com apostilas em PDF, vídeos de demonstração narrados pela voz Alex, videoaulas recomendadas, ferramentas do mercado, carreira e progresso salvo na nuvem.

Publicada em: **https://profjorgerg-gif.github.io/plataforma-estudos-ads/**

## Tecnologias
- React 18 + Vite
- Firebase Authentication (login Google, acesso restrito a um e-mail) e Cloud Firestore (progresso em `progresso/{uid}`)
- GitHub Pages, publicado automaticamente pelo GitHub Actions a cada envio para a branch `main`

## Estrutura
| Caminho | O que é |
|---|---|
| `src/dados.js` | Semestres, disciplinas, ferramentas, projetos, carreira e materiais (apostilas, vídeos, videoaulas) |
| `src/componentes/` | Telas: cabeçalho, disciplinas, janela da disciplina, seções e login |
| `src/useProgresso.js` | Leitura e gravação do progresso no Firestore |
| `src/firebaseConfig.js` | Configuração do app Web do Firebase e e-mail autorizado |
| `public/materiais/` | Apostilas (PDF) e vídeos (MP4) |
| `firestore.rules` | Regras de segurança do Firestore (colar no Console) |
| `.github/workflows/deploy.yml` | Build e publicação no GitHub Pages |

## Como acrescentar os materiais de uma disciplina
1. Coloque o PDF e o MP4 em `public/materiais/`.
2. Em `src/dados.js`, acrescente a disciplina em `MA`, por exemplo:
   `ferr:{pdf:"materiais/ferramentas-apostila.pdf",pag:30,video:"materiais/ferramentas-video.mp4",vt:"Descrição do vídeo"}`
3. Envie para a branch `main`: o site é publicado em 1 a 2 minutos.

## Rodar no computador
```bash
npm install
npm run dev
```
Sem a configuração do Firebase preenchida, a plataforma abre em **modo local** (progresso só no navegador).
