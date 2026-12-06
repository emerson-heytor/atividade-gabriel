const BASE_URL = 'https://parseapi.back4app.com/classes/Tarefa';

const headers = {
  'X-Parse-Application-Id': import.meta.env.VITE_BACK4APP_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_BACK4APP_REST_KEY,
  'Content-Type': 'application/json',
};

export async function listarTarefas() {
  const res = await fetch(`${BASE_URL}?order=-createdAt`, { headers });
  if (!res.ok) throw new Error('Erro ao buscar tarefas');
  const data = await res.json();
  return data.results;
}

export async function criarTarefa(titulo) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ titulo }),
  });
  if (!res.ok) throw new Error('Erro ao criar tarefa');
  return res.json();
}

export async function excluirTarefa(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers,
  });
  if (!res.ok) throw new Error('Erro ao excluir tarefa');
}
