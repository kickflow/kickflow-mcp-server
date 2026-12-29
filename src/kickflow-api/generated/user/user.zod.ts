import * as zod from 'zod'

/**
 * 現在のユーザーを取得します。
 * @summary 現在のユーザーを取得
 */
export const getCurrentUserResponseOneEmailMax = 254

export const getCurrentUserResponseOneCodeMax = 100

export const getCurrentUserResponseOneFirstNameMax = 255

export const getCurrentUserResponseOneLastNameMax = 255

export const getCurrentUserResponseOneFullNameMax = 255

export const getCurrentUserResponseOneEmployeeIdMax = 30

export const getCurrentUserResponseTwoInvitationOneUserEmailMax = 254

export const GetCurrentUserResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(getCurrentUserResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(getCurrentUserResponseOneCodeMax).describe('コード'),
    firstName: zod
      .string()
      .max(getCurrentUserResponseOneFirstNameMax)
      .describe('名'),
    lastName: zod
      .string()
      .max(getCurrentUserResponseOneLastNameMax)
      .describe('姓'),
    fullName: zod
      .string()
      .max(getCurrentUserResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(getCurrentUserResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(getCurrentUserResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * ユーザー一覧を取得します。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 * @summary ユーザー一覧を取得
 */
export const listUsersQueryPageDefault = 1
export const listUsersQueryPageMin = 1

export const listUsersQueryPerPageDefault = 25
export const listUsersQueryPerPageMin = 1
export const listUsersQueryPerPageMax = 100

export const listUsersQuerySortByRegExp = new RegExp(
  '^(email|code|lastUsedOn)(-asc|-desc)?$',
)

export const ListUsersQueryParams = zod.object({
  page: zod
    .int()
    .min(listUsersQueryPageMin)
    .default(listUsersQueryPageDefault)
    .describe('ページ'),
  perPage: zod
    .int()
    .min(listUsersQueryPerPageMin)
    .max(listUsersQueryPerPageMax)
    .default(listUsersQueryPerPageDefault)
    .describe('1ページあたりの件数'),
  status: zod
    .array(zod.enum(['invited', 'activated', 'suspended', 'deactivated']))
    .optional()
    .describe('ステータスによる絞り込み'),
  sortBy: zod
    .string()
    .regex(listUsersQuerySortByRegExp)
    .optional()
    .describe(
      'ソート対象のフィールドと順序。指定可能なフィールド: email, code, lastUsedOn',
    ),
})

export const listUsersResponseEmailMax = 254

export const listUsersResponseCodeMax = 100

export const listUsersResponseFirstNameMax = 255

export const listUsersResponseLastNameMax = 255

export const listUsersResponseFullNameMax = 255

export const listUsersResponseEmployeeIdMax = 30

export const ListUsersResponseItem = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(listUsersResponseEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(listUsersResponseCodeMax).describe('コード'),
    firstName: zod.string().max(listUsersResponseFirstNameMax).describe('名'),
    lastName: zod.string().max(listUsersResponseLastNameMax).describe('姓'),
    fullName: zod
      .string()
      .max(listUsersResponseFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(listUsersResponseEmployeeIdMax)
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
  .describe('ユーザー')
export const ListUsersResponse = zod.array(ListUsersResponseItem)

/**
 * ユーザーを作成します。
 * 作成されたユーザーは招待済みステータスとなり、招待メールが送信されます。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 * @summary ユーザーを作成（招待）
 */
export const createUserBodyCodeMax = 100

export const createUserBodyFirstNameMax = 255

export const createUserBodyLastNameMax = 255

export const createUserBodyEmployeeIdMax = 30

export const createUserBodyMembershipsMax = 5

export const CreateUserBody = zod.object({
  email: zod.email().describe('メールアドレス'),
  code: zod
    .string()
    .max(createUserBodyCodeMax)
    .describe('コード。未指定の場合、ランダムな英数字が自動的に設定されます。'),
  firstName: zod.string().max(createUserBodyFirstNameMax).describe('名'),
  lastName: zod.string().max(createUserBodyLastNameMax).describe('姓'),
  sendEmail: zod
    .boolean()
    .optional()
    .describe(
      '招待メールを送信する場合true（デフォルト）、送信しない場合false',
    ),
  employeeId: zod
    .string()
    .max(createUserBodyEmployeeIdMax)
    .nullish()
    .describe('社員番号'),
  memberships: zod
    .array(
      zod
        .object({
          teamCode: zod.string().describe('所属先チームのコード'),
          gradeCodes: zod
            .array(zod.string())
            .optional()
            .describe(
              '役職コードの配列（省略した場合、または空の配列の場合は、デフォルトの役職）',
            ),
          leader: zod
            .boolean()
            .optional()
            .describe('上長フラグ（デフォルト: false）'),
        })
        .describe('招待時に作成する所属'),
    )
    .max(createUserBodyMembershipsMax)
    .optional()
    .describe('招待時に作成する所属の配列（最大5件）'),
  customFields: zod
    .array(
      zod.object({
        code: zod.string().describe('UserCustomField#code'),
        value: zod
          .union([
            zod.string(),
            zod.number(),
            zod.array(zod.string()),
            zod.null(),
          ])
          .describe(
            'fieldType に応じた値。number / integer は文字列で送信する\n(JSON 数値も互換のため許容するが、保存時に文字列へ正規化される)。\nnumber / integer では桁区切りのカンマは使用できず、通常表記の数値文字列のみ受け付ける (指定した場合は 422)。\nnull でクリア。\n',
          ),
      }),
    )
    .optional()
    .describe(
      'ユーザーカスタムフィールドの値の一覧。各要素は { code, value }。\ncode は UserCustomField#code を指定します。\nvalue は fieldType に応じた値 (string / number / string[] / null)。\nvalue に null を指定すると、そのフィールドの値をクリアします。\nこのパラメータは、エンタープライズ/トライアル契約テナントでのみ有効です。\n',
    ),
})

export const createUserResponseOneEmailMax = 254

export const createUserResponseOneCodeMax = 100

export const createUserResponseOneFirstNameMax = 255

export const createUserResponseOneLastNameMax = 255

export const createUserResponseOneFullNameMax = 255

export const createUserResponseOneEmployeeIdMax = 30

export const createUserResponseTwoInvitationOneUserEmailMax = 254

export const CreateUserResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(createUserResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(createUserResponseOneCodeMax).describe('コード'),
    firstName: zod
      .string()
      .max(createUserResponseOneFirstNameMax)
      .describe('名'),
    lastName: zod.string().max(createUserResponseOneLastNameMax).describe('姓'),
    fullName: zod
      .string()
      .max(createUserResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(createUserResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(createUserResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * ユーザーを一件取得します。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 * @summary ユーザーを取得
 */
export const getUserPathUserIdRegExp = new RegExp('^[a-zA-Z0-9_-]+$')

export const GetUserParams = zod.object({
  userId: zod
    .string()
    .regex(getUserPathUserIdRegExp)
    .describe('ユーザーのUUIDまたはコード'),
})

export const getUserResponseOneEmailMax = 254

export const getUserResponseOneCodeMax = 100

export const getUserResponseOneFirstNameMax = 255

export const getUserResponseOneLastNameMax = 255

export const getUserResponseOneFullNameMax = 255

export const getUserResponseOneEmployeeIdMax = 30

export const getUserResponseTwoInvitationOneUserEmailMax = 254

export const GetUserResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(getUserResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(getUserResponseOneCodeMax).describe('コード'),
    firstName: zod.string().max(getUserResponseOneFirstNameMax).describe('名'),
    lastName: zod.string().max(getUserResponseOneLastNameMax).describe('姓'),
    fullName: zod
      .string()
      .max(getUserResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(getUserResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(getUserResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * ユーザーを削除します（論理削除）。
 * 削除されたユーザーは削除済ステータスとなりますが、引き続きユーザー情報にアクセス可能です。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 * @summary ユーザーを削除
 */
export const deleteUserPathUserIdRegExp = new RegExp('^[a-zA-Z0-9_-]+$')

export const DeleteUserParams = zod.object({
  userId: zod
    .string()
    .regex(deleteUserPathUserIdRegExp)
    .describe('ユーザーのUUIDまたはコード'),
})

export const deleteUserResponseOneEmailMax = 254

export const deleteUserResponseOneCodeMax = 100

export const deleteUserResponseOneFirstNameMax = 255

export const deleteUserResponseOneLastNameMax = 255

export const deleteUserResponseOneFullNameMax = 255

export const deleteUserResponseOneEmployeeIdMax = 30

export const deleteUserResponseTwoInvitationOneUserEmailMax = 254

export const DeleteUserResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(deleteUserResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(deleteUserResponseOneCodeMax).describe('コード'),
    firstName: zod
      .string()
      .max(deleteUserResponseOneFirstNameMax)
      .describe('名'),
    lastName: zod.string().max(deleteUserResponseOneLastNameMax).describe('姓'),
    fullName: zod
      .string()
      .max(deleteUserResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(deleteUserResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(deleteUserResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * ユーザーを更新します。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 *
 * スーパー管理者ロールに所属しないユーザーは、次のユーザーのメールアドレスを変更できません。変更しようとすると `403` (`missing_permission`) を返します。
 *
 * - スーパー管理者ロールに所属するユーザー
 * - 自分より広い管理権限を持つユーザー
 * @summary ユーザーを更新
 */
export const updateUserPathUserIdRegExp = new RegExp('^[a-zA-Z0-9_-]+$')

export const UpdateUserParams = zod.object({
  userId: zod
    .string()
    .regex(updateUserPathUserIdRegExp)
    .describe('ユーザーのUUIDまたはコード'),
})

export const updateUserBodyEmailMax = 254

export const updateUserBodyCodeMax = 100

export const updateUserBodyFirstNameMax = 255

export const updateUserBodyLastNameMax = 255

export const updateUserBodyEmployeeIdMax = 30

export const UpdateUserBody = zod.object({
  email: zod
    .email()
    .max(updateUserBodyEmailMax)
    .optional()
    .describe('メールアドレス'),
  code: zod.string().max(updateUserBodyCodeMax).optional().describe('コード'),
  firstName: zod
    .string()
    .max(updateUserBodyFirstNameMax)
    .optional()
    .describe('名'),
  lastName: zod
    .string()
    .max(updateUserBodyLastNameMax)
    .optional()
    .describe('姓'),
  employeeId: zod
    .string()
    .max(updateUserBodyEmployeeIdMax)
    .nullish()
    .describe('社員番号'),
  customFields: zod
    .array(
      zod.object({
        code: zod.string().describe('UserCustomField#code'),
        value: zod
          .union([
            zod.string(),
            zod.number(),
            zod.array(zod.string()),
            zod.null(),
          ])
          .describe(
            'fieldType に応じた値。number / integer は文字列で送信する\n(JSON 数値も互換のため許容するが、保存時に文字列へ正規化される)。\nnumber / integer では桁区切りのカンマは使用できず、通常表記の数値文字列のみ受け付ける (指定した場合は 422)。\nnull でクリア。\n',
          ),
      }),
    )
    .optional()
    .describe(
      'ユーザーカスタムフィールドの値の一覧。各要素は { code, value }。\ncode は UserCustomField#code を指定します。\nvalue は fieldType に応じた値 (string / number / string[] / null)。\nvalue に null を指定すると、そのフィールドの値をクリアします。\nこのパラメータは、エンタープライズ/トライアル契約テナントでのみ有効です。\n',
    ),
})

export const updateUserResponseOneEmailMax = 254

export const updateUserResponseOneCodeMax = 100

export const updateUserResponseOneFirstNameMax = 255

export const updateUserResponseOneLastNameMax = 255

export const updateUserResponseOneFullNameMax = 255

export const updateUserResponseOneEmployeeIdMax = 30

export const updateUserResponseTwoInvitationOneUserEmailMax = 254

export const UpdateUserResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(updateUserResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(updateUserResponseOneCodeMax).describe('コード'),
    firstName: zod
      .string()
      .max(updateUserResponseOneFirstNameMax)
      .describe('名'),
    lastName: zod.string().max(updateUserResponseOneLastNameMax).describe('姓'),
    fullName: zod
      .string()
      .max(updateUserResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(updateUserResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(updateUserResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * メールアドレスからユーザーを取得します（完全一致）
 * ※メールアドレスはURLエンコードしたものを送ってください。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 * @summary メールアドレスからユーザーを取得
 */
export const LookupUserByEmailQueryParams = zod.object({
  email: zod.string().describe('メールアドレス（URLエンコードを行ったもの）'),
})

export const lookupUserByEmailResponseOneEmailMax = 254

export const lookupUserByEmailResponseOneCodeMax = 100

export const lookupUserByEmailResponseOneFirstNameMax = 255

export const lookupUserByEmailResponseOneLastNameMax = 255

export const lookupUserByEmailResponseOneFullNameMax = 255

export const lookupUserByEmailResponseOneEmployeeIdMax = 30

export const lookupUserByEmailResponseTwoInvitationOneUserEmailMax = 254

export const LookupUserByEmailResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(lookupUserByEmailResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod
      .string()
      .max(lookupUserByEmailResponseOneCodeMax)
      .describe('コード'),
    firstName: zod
      .string()
      .max(lookupUserByEmailResponseOneFirstNameMax)
      .describe('名'),
    lastName: zod
      .string()
      .max(lookupUserByEmailResponseOneLastNameMax)
      .describe('姓'),
    fullName: zod
      .string()
      .max(lookupUserByEmailResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(lookupUserByEmailResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(lookupUserByEmailResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * 削除されたユーザーを再び招待します。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 * @summary ユーザーを再招待
 */
export const reinviteUserPathUserIdRegExp = new RegExp('^[a-zA-Z0-9_-]+$')

export const ReinviteUserParams = zod.object({
  userId: zod
    .string()
    .regex(reinviteUserPathUserIdRegExp)
    .describe('ユーザーのUUIDまたはコード'),
})

export const reinviteUserResponseOneEmailMax = 254

export const reinviteUserResponseOneCodeMax = 100

export const reinviteUserResponseOneFirstNameMax = 255

export const reinviteUserResponseOneLastNameMax = 255

export const reinviteUserResponseOneFullNameMax = 255

export const reinviteUserResponseOneEmployeeIdMax = 30

export const reinviteUserResponseTwoInvitationOneUserEmailMax = 254

export const ReinviteUserResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(reinviteUserResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(reinviteUserResponseOneCodeMax).describe('コード'),
    firstName: zod
      .string()
      .max(reinviteUserResponseOneFirstNameMax)
      .describe('名'),
    lastName: zod
      .string()
      .max(reinviteUserResponseOneLastNameMax)
      .describe('姓'),
    fullName: zod
      .string()
      .max(reinviteUserResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(reinviteUserResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(reinviteUserResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * 有効なユーザーを一時停止します。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 * @summary ユーザーを一時停止
 */
export const suspendUserPathUserIdRegExp = new RegExp('^[a-zA-Z0-9_-]+$')

export const SuspendUserParams = zod.object({
  userId: zod
    .string()
    .regex(suspendUserPathUserIdRegExp)
    .describe('ユーザーのUUIDまたはコード'),
})

export const suspendUserResponseOneEmailMax = 254

export const suspendUserResponseOneCodeMax = 100

export const suspendUserResponseOneFirstNameMax = 255

export const suspendUserResponseOneLastNameMax = 255

export const suspendUserResponseOneFullNameMax = 255

export const suspendUserResponseOneEmployeeIdMax = 30

export const suspendUserResponseTwoInvitationOneUserEmailMax = 254

export const SuspendUserResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(suspendUserResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(suspendUserResponseOneCodeMax).describe('コード'),
    firstName: zod
      .string()
      .max(suspendUserResponseOneFirstNameMax)
      .describe('名'),
    lastName: zod
      .string()
      .max(suspendUserResponseOneLastNameMax)
      .describe('姓'),
    fullName: zod
      .string()
      .max(suspendUserResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(suspendUserResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(suspendUserResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * 一時停止中のユーザーを有効化します。
 *
 * このAPIの実行には、ユーザーの管理権限が必要です。
 * @summary ユーザーを再有効化
 */
export const reactivateUserPathUserIdRegExp = new RegExp('^[a-zA-Z0-9_-]+$')

export const ReactivateUserParams = zod.object({
  userId: zod
    .string()
    .regex(reactivateUserPathUserIdRegExp)
    .describe('ユーザーのUUIDまたはコード'),
})

export const reactivateUserResponseOneEmailMax = 254

export const reactivateUserResponseOneCodeMax = 100

export const reactivateUserResponseOneFirstNameMax = 255

export const reactivateUserResponseOneLastNameMax = 255

export const reactivateUserResponseOneFullNameMax = 255

export const reactivateUserResponseOneEmployeeIdMax = 30

export const reactivateUserResponseTwoInvitationOneUserEmailMax = 254

export const ReactivateUserResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(reactivateUserResponseOneEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(reactivateUserResponseOneCodeMax).describe('コード'),
    firstName: zod
      .string()
      .max(reactivateUserResponseOneFirstNameMax)
      .describe('名'),
    lastName: zod
      .string()
      .max(reactivateUserResponseOneLastNameMax)
      .describe('姓'),
    fullName: zod
      .string()
      .max(reactivateUserResponseOneFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(reactivateUserResponseOneEmployeeIdMax)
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
  .describe('ユーザー')
  .and(
    zod.object({
      userLineWorksAccount: zod
        .union([
          zod.object({
            lineWorksAccountId: zod.string().describe('LINE WORKSアカウントID'),
          }),
          zod.null(),
        ])
        .describe('LINE WORKSアカウント。連携していない場合はnull。'),
      invitation: zod
        .union([
          zod
            .object({
              expiresAt: zod.iso
                .datetime({ offset: true })
                .describe('招待の有効期限'),
              userEmail: zod
                .email()
                .max(reactivateUserResponseTwoInvitationOneUserEmailMax)
                .describe('招待先のメールアドレス'),
              userLocale: zod.string().describe('招待先の言語'),
              createdAt: zod.iso
                .datetime({ offset: true })
                .describe('作成日時'),
              updatedAt: zod.iso
                .datetime({ offset: true })
                .describe('更新日時'),
            })
            .describe('ユーザーの招待'),
          zod.null(),
        ])
        .describe('招待情報。招待情報が存在しない場合はnull。'),
    }),
  )
  .describe('ユーザー詳細')

/**
 * ユーザーの所属チーム一覧を取得します。
 *
 * このAPIの実行には、チームの管理権限が必要です。
 * @summary ユーザーの所属チーム一覧を取得
 */
export const listUserTeamsPathUserIdRegExp = new RegExp('^[a-zA-Z0-9_-]+$')

export const ListUserTeamsParams = zod.object({
  userId: zod
    .string()
    .regex(listUserTeamsPathUserIdRegExp)
    .describe('ユーザーのUUIDまたはコード'),
})

export const listUserTeamsQueryPageDefault = 1
export const listUserTeamsQueryPageMin = 1

export const listUserTeamsQueryPerPageDefault = 25
export const listUserTeamsQueryPerPageMin = 1
export const listUserTeamsQueryPerPageMax = 100

export const ListUserTeamsQueryParams = zod.object({
  page: zod
    .int()
    .min(listUserTeamsQueryPageMin)
    .default(listUserTeamsQueryPageDefault)
    .describe('ページ'),
  perPage: zod
    .int()
    .min(listUserTeamsQueryPerPageMin)
    .max(listUserTeamsQueryPerPageMax)
    .default(listUserTeamsQueryPerPageDefault)
    .describe('1ページあたりの件数'),
  submittable: zod
    .boolean()
    .optional()
    .describe(
      'trueの場合、申請可能なチームのみ返す。デフォルトはfalse（すべてのチームを返す）',
    ),
})

export const listUserTeamsResponseNameMax = 300

export const listUserTeamsResponseCodeMax = 100

export const listUserTeamsResponseNotesMax = 10000

export const listUserTeamsResponseUsersCountMin = 0

export const ListUserTeamsResponseItem = zod
  .object({
    id: zod.uuid().describe('UUID'),
    name: zod.string().max(listUserTeamsResponseNameMax).describe('名前'),
    fullName: zod.string().describe('上位組織を含む名前'),
    code: zod.string().max(listUserTeamsResponseCodeMax).describe('コード'),
    notes: zod
      .string()
      .max(listUserTeamsResponseNotesMax)
      .nullable()
      .describe('管理用メモ'),
    approveOnly: zod.boolean().describe('承認専用チームかどうか'),
    usersCount: zod
      .int()
      .min(listUserTeamsResponseUsersCountMin)
      .describe('ユーザー数'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('チーム')
export const ListUserTeamsResponse = zod.array(ListUserTeamsResponseItem)

/**
 * ユーザーの管理者ロール一覧を取得します。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary ユーザーの管理者ロール一覧を取得
 */
export const listUserRolesPathUserIdRegExp = new RegExp('^[a-zA-Z0-9_-]+$')

export const ListUserRolesParams = zod.object({
  userId: zod
    .string()
    .regex(listUserRolesPathUserIdRegExp)
    .describe('ユーザーのUUIDまたはコード'),
})

export const listUserRolesQueryPageDefault = 1
export const listUserRolesQueryPageMin = 1

export const listUserRolesQueryPerPageDefault = 25
export const listUserRolesQueryPerPageMin = 1
export const listUserRolesQueryPerPageMax = 100

export const ListUserRolesQueryParams = zod.object({
  page: zod
    .int()
    .min(listUserRolesQueryPageMin)
    .default(listUserRolesQueryPageDefault)
    .describe('ページ'),
  perPage: zod
    .int()
    .min(listUserRolesQueryPerPageMin)
    .max(listUserRolesQueryPerPageMax)
    .default(listUserRolesQueryPerPageDefault)
    .describe('1ページあたりの件数'),
})

export const listUserRolesResponseNameMax = 300

export const listUserRolesResponseUsersCountMin = 0

export const ListUserRolesResponseItem = zod
  .object({
    id: zod.uuid().describe('UUID'),
    name: zod.string().max(listUserRolesResponseNameMax).describe('名前'),
    editable: zod
      .boolean()
      .describe(
        '編集可能かどうか。「すべての管理者」のときだけfalseになります。',
      ),
    usersCount: zod
      .int()
      .min(listUserRolesResponseUsersCountMin)
      .describe('この管理者ロールに所属するユーザー数'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('管理者ロール')
export const ListUserRolesResponse = zod.array(ListUserRolesResponseItem)
