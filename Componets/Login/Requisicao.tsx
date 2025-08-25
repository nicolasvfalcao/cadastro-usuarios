// Interface para tipar os dados que vou mandar
interface LoginPayload {
  email: string;
  password: string;
}

// Interface para tipar a resposta (exemplo, pode mudar conforme sua API)
interface LoginResponse {
  token?: string;
  message?: string;
  [key: string]: any; // para pegar qualquer outro campo que a API devolver
}

async function fetchLoginData(): Promise<void> {
  try {
    // Cria os dados que serão enviados no POST
    const payload: LoginPayload = {
      email: "willklein1012@gmail.com",
      password: "pretonobranco",
    };

    // Faz a requisição POST
    const response = await fetch("auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    // Verifica se houve erro HTTP
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    // Converte a resposta para JSON
    const data: LoginResponse = await response.json();

    // Converte JSON em string formatada
    const prettyData = JSON.stringify(data, null, 2);

    // Reescreve o body mostrando a resposta
    document.body.innerHTML = `<pre>${prettyData}</pre>`;
  } catch (error) {
    // Mostra erro no body
    document.body.innerHTML = `<h2>Erro ao buscar dados da API</h2><p>${error}</p>`;
  }
}

// Executa quando a página carregar
fetchLoginData();
