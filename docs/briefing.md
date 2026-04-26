Aqui está o Briefing de Produto Completo para o Projeto 13: Image Optimizer (Client-side).

Copie todo o texto abaixo e cole no seu novo chat. Ele foi escrito como se eu fosse o Product Owner (Você, o usuário) explicando exatamente o que preciso.

📋 Briefing de Produto: Image Optimizer (PixelPerfect)
Para: Product Manager & Tech Lead (IA) De: Product Owner (Usuário Final) Data: 24 Abr 2026 Prioridade: Alta Status: Pronto para Desenvolvimento

1. O Problema Real (A Dor)
Eu sou um desenvolvedor e a otimização de imagens é uma das tarefas mais chatas e críticas para o desempenho da web.

Minhas dores específicas:

As imagens que meus designers me enviam são gigantes (5MB+), e eu preciso redimensionar e comprimir antes de subir no repositório.
Ferramentas online (TinyPNG, etc.) exigem que eu faça upload das imagens, o que é lento e inseguro para imagens privadas ou proprietárias.
Eu preciso converter formatos (ex: PNG para WebP) para melhorar o SEO e performance, mas não tenho um conversor rápido no meu fluxo.
Ferramentas de desktop (Photoshop, GIMP) são pesadas e excessivas para apenas redimensionar 5 fotos.
Não tenho uma forma rápida de ver o antes e depois (tamanho e qualidade) lado a lado.
Processar muitas imagens de uma vez (batch) é um pesadelo manual.
Eu preciso de uma ferramenta que:

Processe imagens 100% no navegador (sem upload para servidor).
Comprima imagens com controle de qualidade (slider 0-100%).
Redimensione imagens (por largura, altura ou porcentagem).
Converta formatos (JPG, PNG, WebP, AVIF).
Mostre comparação visual (Slider Antes/Depois).
Permita Batch Processing (processar múltiplas imagens de uma vez).
Baixe o resultado individualmente ou em ZIP.
2. A Solução Esperada (O Produto)
Quero um Image Optimizer Client-side que funcione como um "estúdio de fotografia leve". Não é apenas um redimensionador. É um sistema de processamento de imagem via Canvas API com controle granular.

A Jornada do Usuário (User Flow)
Fase 1: Upload e Seleção
Eu abro o app e vejo uma área de Drop Zone grande e central.
Eu arrasto uma ou várias imagens (JPG, PNG, GIF, WebP, SVG).
O app lê os arquivos localmente e exibe thumbnails de cada imagem em uma grid.
Se eu selecionar uma imagem, ela entra no Modo de Edição.
Fase 2: Edição e Otimização (Single Image)
A tela divide-se em:
Esquerda: Preview da imagem original (com zoom/pan).
Direita: Preview da imagem otimizada (atualiza em tempo real).
Centro/Baixo: Painel de Controles.
Controles de Compressão:
Slider Qualidade (0% a 100%).
O app recalcula o tamanho do arquivo em tempo real (ex: "Original: 2.5MB → Otimizado: 450KB (-82%)").
Controles de Redimensionamento:
Inputs para Largura e Altura.
Toggle Manter Proporção (lock aspect ratio).
Slider Escala (ex: 50%, 25%).
Controles de Formato:
Dropdown: JPG, PNG, WebP, AVIF.
Se escolher PNG/WebP, slider de qualidade aparece (se suportado).
Se escolher JPG, slider de qualidade e checkbox "Remover Metadados (EXIF)".
Comparação Visual:
Um slider deslizante sobre a imagem que revela o "Antes" e o "Depois" ao arrastar.
Alternativa: Botão "Hold to Compare" (segurar mouse para ver original).
Fase 3: Batch Processing (Múltiplas Imagens)
Se eu selecionei várias imagens, o app entra em Modo Batch.
Aplico as mesmas configurações (Qualidade, Tamanho, Formato) para todas as imagens.
Vejo uma lista com o status de cada uma (Processando, Concluído, Erro).
Vejo o Total de Economia (ex: "De 50MB para 8MB").
Botão "Baixar Tudo como ZIP".
Fase 4: Exportação
Para imagem única: Botão "Baixar Imagem" (download direto do blob).
Para batch: Botão "Baixar ZIP" (usa JSZip para compilar).
Botão "Copiar para Clipboard" (útil para colar direto no Slack/Notion).
3. Regras de Negócio Críticas (O "Cérebro" do App)
A. Processamento via Canvas API
Tecnologia: Usar HTML5 <canvas> para redimensionar e canvas.toDataURL() ou canvas.toBlob() para compressão/conversão.
Fluxo:
Carregar imagem em Image object.
Desenhar no Canvas com novas dimensões.
Chamar canvas.toBlob(callback, mimeType, quality).
Criar URL de objeto (URL.createObjectURL) para preview e download.
Performance:
Imagens > 20MP (megapixels) devem avisar o usuário sobre possível lentidão.
Usar requestAnimationFrame para atualizar previews sem travar a UI.
Se possível, usar Web Workers para o processamento pesado (compressão) em background.
B. Formatos Suportados
Entrada: JPG, PNG, GIF (animado pode ser estático), WebP, BMP, TIFF, SVG (renderizado como bitmap).
Saída: JPG, PNG, WebP, AVIF (se suportado pelo navegador).
Limitações: AVIF pode não ser suportado em browsers antigos (fallback para WebP).
C. Metadados (EXIF)
Opção: Checkbox "Remover Metadados".
Lógica: Ao redesenhar no Canvas, os metadados originais (GPS, Camera Model) são perdidos naturalmente (o Canvas é apenas pixels). Isso é um benefício de privacidade.
Exceção: Se o usuário quiser preservar EXIF, seria necessário uma lib externa (ex: exif-js), mas para este MVP, remover é o padrão e desejado.
D. Batch Processing
Fila: Processar imagens uma por uma para não estourar a memória.
Progresso: Barra de progresso global para o batch.
ZIP: Usar biblioteca JSZip para empacotar os blobs resultantes.
4. Diretrizes de Design (Apple-Style Premium)
O App deve parecer uma ferramenta de design profissional. Visual, limpa e focada na imagem.

Paleta de Cores (Dark Mode Nativo)
Fundo: bg-zinc-950.
Superfícies: bg-zinc-900/60 com backdrop-blur-xl.
Bordas: border-white/5.
Texto Principal: text-zinc-50.
Texto Secundário: text-zinc-400.
Cores de Estado:
Economia Alta: Verde Esmeralda (text-emerald-400).
Economia Baixa: Amarelo Âmbar (text-amber-400).
Erro: Vermelho Coral (text-rose-400).
Slider Handle: Azul Suave (bg-blue-500).
Layout e Estrutura
Header: Título + Botão "Upload" + Indicador de Batch (se ativo).
Main Content:
Single Mode: Split view (Original | Otimizado) com slider comparativo no meio.
Batch Mode: Grid de thumbnails com controles globais no topo e lista de status embaixo.
Controls Panel: Sidebar lateral (desktop) ou drawer (mobile) com sliders e inputs.
Drop Zone: Overlay com efeito de brilho ao arrastar arquivo.
Micro-interações e Animações (Framer Motion)
Upload: Thumbnails aparecem com scale-in.
Compressão: Preview da direita atualiza suavemente (fade) ao mover slider.
Slider Comparativo: O divisor move suavemente, revelando a imagem de trás.
Download: Botão muda para spinner, depois para "Check".
Batch: Barra de progresso preenche suavemente.
Tipografia
Fonte: Inter ou San Francisco.
Dados: JetBrains Mono para tamanhos de arquivo (ex: "2.4 MB").
Tamanhos: Controles devem ser grandes e fáceis de tocar (mobile).
5. Critérios de Aceite (Definition of Done)
Para considerar este projeto ENTREGUE, ele deve atender a TODOS os pontos abaixo:

Funcionalidade:

 Upload de múltiplas imagens (drag-and-drop e seletor).
 Compressão com slider de qualidade (0-100%).
 Redimensionamento (largura/altura/escala) com lock de proporção.
 Conversão de formatos (JPG, PNG, WebP).
 Comparação visual Antes/Depois (slider).
 Batch processing com download em ZIP.
 Remoção automática de metadados (EXIF).
 Download individual e em lote.
Design & UX:

 O app é 100% responsivo.
 O modo escuro é elegante e foca na imagem.
 As animações são fluidas.
 Feedback visual claro de economia de espaço.
 Slider comparativo funciona perfeitamente.
Qualidade Técnica:

 Código em TypeScript estrito.
 Uso de Canvas API para processamento.
 Uso de Web Workers (se possível) para não travar UI.
 Uso de JSZip para batch download.
 Processamento 100% client-side (sem upload).
 Uso de Zustand para estado.
 Não há erros no console.
Entrega:

 Projeto deployado.
 README com instruções de uso e limitações de formato.
6. O Que NÃO Quero (Anti-Personas)
Não quero que o app envie imagens para servidor (100% local).
Não quero que o app trave ao processar uma imagem de 20MB (deve avisar ou usar worker).
Não quero que a comparação Antes/Depois tenha lag visível.
Não quero um design com muitas cores (mantém o foco na imagem).
Não quero que o batch processamento falhe silenciosamente (mostrar erro por imagem).
Não quero que o download do ZIP falhe em arquivos muito grandes (streaming se possível).
7. Instruções para a IA (Tech Lead)
Analise este briefing e proponha a Arquitetura de Processamento (Canvas API vs Libs externas, uso de Web Workers).
Crie o Plano de Execução passo a passo (Setup -> Canvas Utils -> Single Image UI -> Batch Logic -> ZIP Export -> Deploy).
Gere o Código Inicial para:
O Utility imageProcessor.ts com funções resize, compress, convert.
O Hook useImageOptimizer que gerencia o estado da imagem e processamento.
O Componente ComparisonSlider para o efeito Antes/Depois.
O Componente BatchQueue para processamento múltiplo.
A Função downloadZip com JSZip.
Garanta que o design siga estritamente as diretrizes de cores, espaçamento e animações listadas acima.
Estou esperando o plano e o código. Vamos construir isso.

Pronto! Copie este briefing e cole no seu novo chat com a IA de desenvolvimento. Ela terá todo o contexto necessário para gerar o projeto completo.

Qual é o próximo projeto que você quer que eu detalhe? (Projeto 14: Git Command Generator?)
