export default defineEventHandler(event => {
  return {
    ok: true,
    id: getRouterParam(event, 'id'),
  }
})
