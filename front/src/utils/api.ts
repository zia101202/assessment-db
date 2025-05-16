const api = async (endpoint: string, method: string, body?: any) => {
  const res = await fetch(`http://localhost:3000${endpoint}`, {
    method,
    body: JSON.stringify(body),
  });
  const data = res.json();

  return data;
};
export { api };
