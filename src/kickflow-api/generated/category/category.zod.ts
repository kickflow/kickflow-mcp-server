import * as zod from 'zod'

/**
 * カテゴリの一覧を取得します。
 * @summary カテゴリの一覧を取得
 */
export const listCategoriesQueryPageDefault = 1
export const listCategoriesQueryPageMin = 1

export const listCategoriesQueryPerPageDefault = 25
export const listCategoriesQueryPerPageMin = 1
export const listCategoriesQueryPerPageMax = 100

export const listCategoriesQuerySortByRegExp = new RegExp(
  '^(name|createdAt|updatedAt)(-asc|-desc)?$',
)

export const ListCategoriesQueryParams = zod.object({
  page: zod
    .int()
    .min(listCategoriesQueryPageMin)
    .default(listCategoriesQueryPageDefault)
    .describe('ページ'),
  perPage: zod
    .int()
    .min(listCategoriesQueryPerPageMin)
    .max(listCategoriesQueryPerPageMax)
    .default(listCategoriesQueryPerPageDefault)
    .describe('1ページあたりの件数'),
  sortBy: zod
    .string()
    .regex(listCategoriesQuerySortByRegExp)
    .optional()
    .describe(
      'ソート対象のフィールドと順序。指定可能なフィールド: name, createdAt, updatedAt',
    ),
})

export const listCategoriesResponseCodeMax = 100

export const listCategoriesResponseNameMax = 100

export const ListCategoriesResponseItem = zod
  .object({
    id: zod.uuid().describe('UUID'),
    code: zod.string().max(listCategoriesResponseCodeMax).describe('コード'),
    name: zod.string().max(listCategoriesResponseNameMax).describe('名前'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('カテゴリ')
export const ListCategoriesResponse = zod.array(ListCategoriesResponseItem)

/**
 * カテゴリを作成します。
 *
 * このAPIの実行には、ワークフロー関連設定の管理権限が必要です。
 * @summary カテゴリを作成
 */
export const CreateCategoryBody = zod.object({
  name: zod.string().describe('名前'),
})

export const createCategoryResponseCodeMax = 100

export const createCategoryResponseNameMax = 100

export const CreateCategoryResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    code: zod.string().max(createCategoryResponseCodeMax).describe('コード'),
    name: zod.string().max(createCategoryResponseNameMax).describe('名前'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('カテゴリ')

/**
 * カテゴリを削除します。
 *
 * このAPIの実行には、ワークフロー関連設定の管理権限が必要です。
 * @summary カテゴリを削除
 */
export const DeleteCategoryParams = zod.object({
  categoryId: zod.uuid().describe('カテゴリのUUID'),
})

export const DeleteCategoryResponse = zod.unknown()

/**
 * カテゴリを更新します。
 *
 * このAPIの実行には、ワークフロー関連設定の管理権限が必要です。
 * @summary カテゴリを更新
 */
export const UpdateCategoryParams = zod.object({
  categoryId: zod.uuid().describe('カテゴリのUUID'),
})

export const UpdateCategoryBody = zod.object({
  name: zod.string().describe('名前'),
})

export const updateCategoryResponseCodeMax = 100

export const updateCategoryResponseNameMax = 100

export const UpdateCategoryResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    code: zod.string().max(updateCategoryResponseCodeMax).describe('コード'),
    name: zod.string().max(updateCategoryResponseNameMax).describe('名前'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('カテゴリ')
