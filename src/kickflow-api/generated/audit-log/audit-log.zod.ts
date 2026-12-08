import * as zod from 'zod'

/**
 * 監査ログの一覧を取得します。
 *
 * このAPIの実行には、監査ログの管理権限が必要です。
 * @summary 監査ログ一覧を取得
 */
export const listAuditLogsQueryPageDefault = 1
export const listAuditLogsQueryPageMin = 1

export const listAuditLogsQueryPerPageDefault = 25
export const listAuditLogsQueryPerPageMin = 1
export const listAuditLogsQueryPerPageMax = 100

export const listAuditLogsQuerySortByRegExp = new RegExp(
  '^(createdAt)(-asc|-desc)?$',
)

export const ListAuditLogsQueryParams = zod.object({
  page: zod
    .int()
    .min(listAuditLogsQueryPageMin)
    .default(listAuditLogsQueryPageDefault)
    .describe('ページ'),
  perPage: zod
    .int()
    .min(listAuditLogsQueryPerPageMin)
    .max(listAuditLogsQueryPerPageMax)
    .default(listAuditLogsQueryPerPageDefault)
    .describe('1ページあたりの件数'),
  sortBy: zod
    .string()
    .regex(listAuditLogsQuerySortByRegExp)
    .optional()
    .describe(
      'ソート対象のフィールドと順序。フィールドは createdAt のみ指定可能。',
    ),
  createdAtStart: zod.string().optional().describe('作成日時の起点'),
  createdAtEnd: zod.string().optional().describe('作成日時の終点'),
  userId: zod.uuid().optional().describe('ユーザーID'),
})

export const listAuditLogsResponseUserOneEmailMax = 254

export const listAuditLogsResponseUserOneCodeMax = 100

export const listAuditLogsResponseUserOneFirstNameMax = 255

export const listAuditLogsResponseUserOneLastNameMax = 255

export const listAuditLogsResponseUserOneFullNameMax = 255

export const listAuditLogsResponseUserOneEmployeeIdMax = 30

export const ListAuditLogsResponseItem = zod
  .object({
    id: zod.uuid().describe('UUID'),
    user: zod
      .union([
        zod
          .object({
            id: zod.uuid().describe('UUID'),
            email: zod
              .email()
              .max(listAuditLogsResponseUserOneEmailMax)
              .describe('メールアドレス'),
            code: zod
              .string()
              .max(listAuditLogsResponseUserOneCodeMax)
              .describe('コード'),
            firstName: zod
              .string()
              .max(listAuditLogsResponseUserOneFirstNameMax)
              .describe('名'),
            lastName: zod
              .string()
              .max(listAuditLogsResponseUserOneLastNameMax)
              .describe('姓'),
            fullName: zod
              .string()
              .max(listAuditLogsResponseUserOneFullNameMax)
              .describe('フルネーム'),
            employeeId: zod
              .string()
              .max(listAuditLogsResponseUserOneEmployeeIdMax)
              .nullable()
              .describe('社員番号'),
            image: zod
              .object({
                '100x100': zod.string().nullable(),
                '64x64': zod.string().nullable(),
                '32x32': zod.string().nullable(),
              })
              .describe('ユーザー画像のURL。サイズごとに複数のURLを返します。'),
            status: zod
              .enum(['invited', 'activated', 'suspended', 'deactivated'])
              .describe('ステータス'),
            locale: zod.string().describe('ロケール（jaまたはen）'),
            userType: zod
              .enum(['normal', 'assistant'])
              .optional()
              .describe(
                'ユーザータイプ。チームメンバー一覧APIのレスポンスには含まれません。',
              ),
            createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
            updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
            deactivatedAt: zod.iso
              .datetime({ offset: true })
              .nullish()
              .describe('削除日時'),
            lastUsedOn: zod.iso
              .date()
              .nullish()
              .describe(
                '最終利用日（kickflowで最後に操作を行った日付。画面からの操作のほか、APIやチャット経由での操作も対象となります）。ユーザー管理権限を持つトークンで /v1/users 配下のユーザー情報を取得した場合に返却されます。',
              ),
            customFields: zod
              .array(
                zod.object({
                  code: zod
                    .string()
                    .describe('UserCustomField#code（変換せずそのまま）'),
                  fieldType: zod
                    .union([
                      zod.literal('text'),
                      zod.literal('textLong'),
                      zod.literal('number'),
                      zod.literal('integer'),
                      zod.literal('checkbox'),
                      zod.literal('pullDown'),
                      zod.literal('date'),
                      zod.literal(null),
                    ])
                    .nullable()
                    .describe('ユーザーカスタムフィールドの入力種別'),
                  value: zod
                    .union([
                      zod.string(),
                      zod.number(),
                      zod.array(zod.string()),
                      zod.null(),
                    ])
                    .describe(
                      'fieldType に応じた値。number / integer は新規に保存された値は文字列で返る\n(旧仕様で保存された既存データは number で返ることがあるため、利用側は string / number の両方を受け付けて扱うこと)。\n',
                    ),
                }),
              )
              .optional()
              .describe(
                'ユーザーカスタムフィールドの値の一覧。各要素は { code, value, fieldType }。\ncode は UserCustomField#code を変換せずそのまま持つ。\nfieldType はユーザーカスタムフィールド定義の入力種別。\nvalue は fieldType に応じた型 (string / number / string[] / null)。\nnumber / integer の value は、新規に保存された値は文字列で返り、旧仕様で保存された既存データは number で返ることがある (利用側は string / number の両方を受け付けて扱うこと)。\n値がセットされているフィールドのみを含む。\nエンタープライズ/トライアル契約テナントで、次の公開境界を満たす場合のみ含まれる。\n通常のユーザー一覧・詳細では、「誰でも閲覧可能」が有効なフィールドを返し、\nユーザー管理権限を持つリクエストには無効なフィールドも返す。\nロールメンバーなど、公開境界外のレスポンス内のネストされたユーザーには\ncustomFields 自体が含まれない。\n定義が存在しない code は、ユーザー管理権限の有無にかかわらず含まれない。\n',
              ),
          })
          .describe('ユーザー'),
        zod.null(),
      ])
      .describe('操作ユーザー。システムによる操作の場合はnull。'),
    action: zod.string().describe('操作種別'),
    data: zod.looseObject({}).nullable().describe('操作データ'),
    remoteIp: zod.string().nullable().describe('リモートIPアドレス'),
    requestId: zod.string().nullable().describe('リクエストID'),
    systemType: zod
      .union([zod.literal('automation'), zod.literal(null)])
      .nullable()
      .describe('システムによる操作種別'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('監査ログ')
export const ListAuditLogsResponse = zod.array(ListAuditLogsResponseItem)
