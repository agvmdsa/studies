# Distingue tempo e espaço corretamente; slide de vocabulário "tempo"↔"espaço" numa pergunta

**Status:** superseded a versão anterior deste arquivo (que registrava erroneamente uma confusão entre tempo e espaço).

O usuário perguntou "se o algoritmo não for in-place, já tem complexidade de tempo maior, e se for recursivo também por causa da call stack?" — mas depois esclareceu que quis dizer **espaço**, não tempo. Com a correção, a pergunta original já estava certa: não ser in-place *é*, por definição, ter espaço maior que O(1); e recursão adiciona espaço proporcional à profundidade da pilha de chamadas. Não houve misconception real — foi só troca de palavra na hora de escrever.

**Por que importa:** o usuário já entende bem a distinção tempo/espaço e a mecânica de pilha de recursão (profundidade = espaço). Não repetir a explicação básica de independência tempo/espaço do zero nas próximas sessões — pode avançar direto pra exemplos que somam as duas fontes de espaço (pilha de recursão + estrutura auxiliar), como Merge Sort (pilha O(log n) + array auxiliar O(n) → domina O(n)). Ver [[02 Complexidade]] e [[07 Recursividade]].
