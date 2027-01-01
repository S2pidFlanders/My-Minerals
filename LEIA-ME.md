# My Minerals — V0.2

Aplicação web instalável (PWA) em português de Portugal. Este ZIP contém apenas a interface, código, ícones e documentação. Não contém os registos, fotografias, credenciais ou IDs pessoais da coleção.

## O que mudou

- Separador «A completar» para fichas validadas com propriedades ainda incompletas.
- Sincronização a pedido, no rodapé, e automaticamente após guardar uma ficha, se houver autorização Google ativa (opção nas Definições).
- Leitura do CSV ao ligar o Google Drive. Alterações locais não são descartadas: a app compara a última versão comum com as versões local e remota, concilia alterações de fichas diferentes e bloqueia se ambas as partes alteraram a mesma ficha.
- Verificação de alterações durante a leitura e antes e depois da gravação. Se o servidor fornecer ETag, a app envia If-Match. Estas verificações não garantem uma transação atómica em todas as situações. Evita editar simultaneamente pelo ChatGPT e pela app.
- O mesmo ID do ficheiro CSV é preservado. Novas fotografias são guardadas com nomes únicos; não substituímos as fotografias anteriores. A fotografia enviada pela app é uma cópia JPEG otimizada (até 900 px no lado maior), não o original de resolução integral.
- Os recortes de referência existentes são preservados enquanto o caminho da fotografia não mudar. Um exemplar novo vindo do Drive pode mostrar uma fotografia de conjunto até existir um recorte ou fotografia individual.

## 1. Antes de publicar

Se fizeste correções na V0.1, abre-a e exporta «Dados privados» (JSON) nas Definições. Usa essa exportação em vez da versão de origem, para não perder correções. Não publiques o HTML privado nem qualquer JSON/CSV de dados no GitHub.

## 2. Publicar no GitHub Pages

1. Cria o repositório `my-minerals` (público se o teu plano não permitir Pages num repositório privado). Se já criaste o repositório para V0.1, atualiza os ficheiros existentes, mantendo o mesmo endereço.
2. Extrai o ZIP no computador. Carrega os ficheiros extraídos diretamente na raiz do repositório (não o ZIP, nem uma pasta exterior).
3. Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
4. Abre o endereço HTTPS que o GitHub Pages indicar. No Android, abre no Chrome e escolhe «Instalar aplicação» ou «Adicionar ao ecrã principal», quando disponível.
5. Definições → Importar JSON privado ou CSV → seleciona o JSON privado exportado da V0.1 ou o JSON separado fornecido. Ele inclui as fichas, recortes e IDs da pasta e do CSV. Não precisas de o publicar. Se usares a mesma origem e perfil de navegador da V0.1, a aplicação tenta reutilizar os dados locais.

## 3. Criar uma autorização OAuth no Google Cloud

A autorização ChatGPT/Google Drive não pode ser reutilizada pela app. O passo seguinte é uma autorização independente, na tua conta, que não requer uma chave de API nem um client secret no navegador.

1. Abre https://console.cloud.google.com/ e cria um projeto pessoal, por exemplo `My Minerals`.
2. Em APIs & Services → Library, ativa «Google Drive API».
3. Em Google Auth Platform, configura Branding (nome My Minerals e email de suporte), Audience (External, caso uses uma conta pessoal; Testing) e Data Access. Adiciona a tua própria conta em Test users.
4. Em Data Access adiciona o âmbito `https://www.googleapis.com/auth/drive`. É um âmbito restrito e amplo: permite ler e alterar ficheiros do Drive. A app limita as suas operações ao CSV e à pasta configurados, mas o token, tecnicamente, tem acesso mais amplo. Autoriza apenas o código que controlas. O Google pode apresentar avisos e impor restrições a apps não verificadas. Não é preciso publicar a aplicação OAuth para todos os utilizadores.
5. Google Auth Platform → Clients → Create client → Web application. Nome: My Minerals Web.
6. Authorized JavaScript origins: introduz a origem HTTPS exata do teu site, por exemplo `https://O-TEU-UTILIZADOR.github.io` (sem `/my-minerals/`). A própria app mostra a origem em Definições. Para testar com servidor local, pode ser necessário autorizar o endereço localhost e a porta utilizados. Não é necessário adicionar redirect URI para o modelo de token usado.
7. Copia apenas o Client ID (termina em `.apps.googleusercontent.com`) para Definições → OAuth Client ID. Não introduzas nem partilhes o client secret. Os outros dois IDs são preenchidos pelo JSON privado; também podem ser copiados dos links da pasta My Minerals e do CSV, se necessário.
8. Carrega «Ligar Google Drive», seleciona a mesma conta usada pelo NAS e autoriza. A app lê o CSV e compara com a versão local. Se o Google bloquear o pedido, confirma a conta de teste, API ativa, origem e âmbito. Não desatives proteções do navegador nem publiques credenciais para contornar um erro.

## 4. Teste de sincronização

Antes de editar a coleção, verifica se aparecem os registos atuais. O teste de gravação deve ser uma correção real numa ficha (não introduzir espécimes fictícios). Altera uma observação ou valida uma identificação e guarda. A app deve indicar «CSV atualizado e verificado no Drive». Confirma no NAS que a mesma alteração apareceu no ficheiro `minerais.csv`.

Se a sessão OAuth expirar, volta a ligar a conta. O token existe apenas em memória, não é armazenado nem enviado ao ChatGPT. Sem sessão, a edição fica local até ligares e sincronizares. A aplicação não faz sincronização contínua em segundo plano; o Cloud Drives do NAS continua a fazer o espelho Drive → NAS automaticamente.

Se houver conflito, exporta os dados privados antes de qualquer reimportação. O envio é bloqueado se a mesma ficha foi alterada nos dois lados; resolve a diferença manualmente com a versão exportada e o CSV remoto. A app não apaga registos nem fotografias no Drive. Guarda cópias de segurança versionadas, pois a sincronização não é um backup contra todas as alterações incorretas.

## Testes e limites

Testados num navegador Chromium, com dados privados de referência (35 fichas, 7 pendentes), armazenamento e Google Drive simulados: edição e validação, filtro A completar, serialização local, conciliação de fichas distintas, bloqueio de conflito e verificação de gravação. A autorização real, a publicação GitHub, a instalação móvel e a sincronização com o NAS ainda precisam de ser validadas no teu ambiente. O HTML privado separado funciona como versão de teste local; a ligação OAuth deve ser usada na versão publicada em HTTPS.

Referências oficiais:
- https://developers.google.com/workspace/drive/api/quickstart/js
- https://developers.google.com/identity/oauth2/web/guides/get-google-api-clientid
- https://developers.google.com/identity/oauth2/web/guides/use-token-model
- https://developers.google.com/workspace/drive/api/guides/api-specific-auth

## V0.3 — Biblioteca de referência
Inclui 23 fichas de referência (22 espécies e obsidiana), com aliases. Propriedades típicas, não ensaios do exemplar. Seleciona o nome ou espécie e confirma o preenchimento. CSV passa de 32 a 38 campos; a V0.3 importa o formato anterior. Antes de sincronizar, exporta uma cópia e atualiza todos os clientes; a V0.2 não suporta o CSV expandido. A autorização OAuth continua por validar com a conta real. O código público não contém dados pessoais.
