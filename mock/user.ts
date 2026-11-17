import type { MockMethod } from 'vite-plugin-mock'
import Mock from 'mockjs'

const { Random } = Mock

export default [
  {
    url: '/api/user/info',
    method: 'get',
    response: ({ query }: { query: Record<string, string> }) => {
      return {
        code: 0,
        data: {
          id: Number(query.id) || 1,
          name: Random.cname(),
          role: 'admin',
        },
      }
    },
  },
  {
    url: '/api/user/list',
    method: 'get',
    response: ({ query }: { query: Record<string, string> }) => {
      const page = Number(query.page) || 1
      const size = Number(query.size) || 10
      return {
        code: 0,
        data: {
          total: 100,
          list: Mock.mock({
            [`list|${size}`]: [
              {
                'id|+1': (page - 1) * size + 1,
                name: '@cname',
                email: '@email',
                'age|18-60': 1,
              },
            ],
          }).list,
        },
      }
    },
  },
] as MockMethod[]
