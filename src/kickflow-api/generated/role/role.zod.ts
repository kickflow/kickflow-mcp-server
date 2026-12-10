import * as zod from 'zod'

/**
 * 管理者ロールの一覧を取得します。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary 管理者ロールの一覧を取得
 */
export const listRolesQueryPageDefault = 1
export const listRolesQueryPageMin = 1

export const listRolesQueryPerPageDefault = 25
export const listRolesQueryPerPageMin = 1
export const listRolesQueryPerPageMax = 100

export const listRolesQuerySortByRegExp = new RegExp(
  '^(createdAt|name)(-asc|-desc)?$',
)

export const ListRolesQueryParams = zod.object({
  page: zod
    .int()
    .min(listRolesQueryPageMin)
    .default(listRolesQueryPageDefault)
    .describe('ページ'),
  perPage: zod
    .int()
    .min(listRolesQueryPerPageMin)
    .max(listRolesQueryPerPageMax)
    .default(listRolesQueryPerPageDefault)
    .describe('1ページあたりの件数'),
  sortBy: zod
    .string()
    .regex(listRolesQuerySortByRegExp)
    .optional()
    .describe(
      'ソート対象のフィールドと順序。指定可能なフィールド: createdAt, name',
    ),
})

export const listRolesResponseNameMax = 300

export const listRolesResponseUsersCountMin = 0

export const ListRolesResponseItem = zod
  .object({
    id: zod.uuid().describe('UUID'),
    name: zod.string().max(listRolesResponseNameMax).describe('名前'),
    editable: zod
      .boolean()
      .describe(
        '編集可能かどうか。「すべての管理者」のときだけfalseになります。',
      ),
    usersCount: zod
      .int()
      .min(listRolesResponseUsersCountMin)
      .describe('この管理者ロールに所属するユーザー数'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('管理者ロール')
export const ListRolesResponse = zod.array(ListRolesResponseItem)

/**
 * 管理者ロールを作成します。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary 管理者ロールを作成
 */
export const CreateRoleBody = zod
  .object({
    name: zod.string().describe('名前'),
    permissionList: zod
      .array(
        zod.object({
          permission: zod
            .enum([
              'tenant',
              'billing',
              'integration',
              'security',
              'audit',
              'stats',
              'workflow',
              'route',
              'pipeline',
              'workflow_misc',
              'user',
              'team',
              'role',
              'master',
              'master_read',
              'ticket_read',
              'ticket_write',
              'label',
              'automation',
            ])
            .describe('権限タイプ'),
          restricted: zod.boolean().describe('管理対象を制限する場合true'),
          folderIds: zod
            .array(zod.uuid())
            .optional()
            .describe(
              '管理対象のフォルダID。同一IDの重複指定は不可（大文字小文字の表記違いも同一IDとして扱う）。',
            ),
          generalMasterIds: zod
            .array(zod.uuid())
            .optional()
            .describe(
              '管理対象の汎用マスタID。同一IDの重複指定は不可（大文字小文字の表記違いも同一IDとして扱う）。',
            ),
          teamIds: zod
            .array(zod.uuid())
            .optional()
            .describe(
              '管理対象のチームID。同一IDの重複指定は不可（大文字小文字の表記違いも同一IDとして扱う）。',
            ),
        }),
      )
      .describe('権限リスト'),
  })
  .describe('管理者ロールを作成するときのrequest body')

export const createRoleResponseOneNameMax = 300

export const createRoleResponseOneUsersCountMin = 0

export const createRoleResponseTwoPermissionListItemFoldersItemNameMax = 300

export const createRoleResponseTwoPermissionListItemFoldersItemCodeMax = 100

export const createRoleResponseTwoPermissionListItemFoldersItemWorkflowsCountMin = 0

export const createRoleResponseTwoPermissionListItemFoldersItemRoutesCountMin = 0

export const createRoleResponseTwoPermissionListItemFoldersItemPipelinesCountMin = 0

export const createRoleResponseTwoPermissionListItemGeneralMastersItemCodeMax = 100

export const createRoleResponseTwoPermissionListItemGeneralMastersItemNameMax = 300

export const createRoleResponseTwoPermissionListItemGeneralMastersItemDescriptionMax = 10000

export const createRoleResponseTwoPermissionListItemGeneralMastersItemItemsCountMin = 0

export const createRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemTitleMax = 300

export const createRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemDescriptionMax = 10000

export const createRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemCodeMax = 100

export const createRoleResponseTwoPermissionListItemTeamsItemNameMax = 300

export const createRoleResponseTwoPermissionListItemTeamsItemCodeMax = 100

export const createRoleResponseTwoPermissionListItemTeamsItemNotesMax = 10000

export const createRoleResponseTwoPermissionListItemTeamsItemUsersCountMin = 0

export const CreateRoleResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    name: zod.string().max(createRoleResponseOneNameMax).describe('名前'),
    editable: zod
      .boolean()
      .describe(
        '編集可能かどうか。「すべての管理者」のときだけfalseになります。',
      ),
    usersCount: zod
      .int()
      .min(createRoleResponseOneUsersCountMin)
      .describe('この管理者ロールに所属するユーザー数'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('管理者ロール')
  .and(
    zod.object({
      permissionList: zod
        .array(
          zod.object({
            permission: zod
              .enum([
                'tenant',
                'billing',
                'integration',
                'security',
                'audit',
                'stats',
                'workflow',
                'route',
                'pipeline',
                'workflow_misc',
                'user',
                'team',
                'role',
                'master',
                'master_read',
                'ticket_read',
                'ticket_write',
                'label',
                'automation',
              ])
              .describe('権限タイプ'),
            restricted: zod
              .boolean()
              .describe('管理対象が制限されている場合true'),
            folders: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    name: zod
                      .string()
                      .max(
                        createRoleResponseTwoPermissionListItemFoldersItemNameMax,
                      )
                      .describe('名前'),
                    fullName: zod
                      .string()
                      .describe('フルネーム（ルートフォルダからのパス）'),
                    code: zod
                      .string()
                      .max(
                        createRoleResponseTwoPermissionListItemFoldersItemCodeMax,
                      )
                      .describe('コード'),
                    description: zod.string().nullable().describe('説明'),
                    workflowsCount: zod
                      .int()
                      .min(
                        createRoleResponseTwoPermissionListItemFoldersItemWorkflowsCountMin,
                      )
                      .describe('フォルダ内のワークフロー数'),
                    routesCount: zod
                      .int()
                      .min(
                        createRoleResponseTwoPermissionListItemFoldersItemRoutesCountMin,
                      )
                      .describe('フォルダ内の経路数'),
                    pipelinesCount: zod
                      .int()
                      .min(
                        createRoleResponseTwoPermissionListItemFoldersItemPipelinesCountMin,
                      )
                      .describe('フォルダ内のパイプライン数'),
                    editable: zod.boolean().describe('編集可能かどうか'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                  })
                  .describe('フォルダ'),
              )
              .describe('管理対象のフォルダ'),
            generalMasters: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    code: zod
                      .string()
                      .max(
                        createRoleResponseTwoPermissionListItemGeneralMastersItemCodeMax,
                      )
                      .describe('コード'),
                    name: zod
                      .string()
                      .max(
                        createRoleResponseTwoPermissionListItemGeneralMastersItemNameMax,
                      )
                      .describe('名前'),
                    description: zod
                      .string()
                      .max(
                        createRoleResponseTwoPermissionListItemGeneralMastersItemDescriptionMax,
                      )
                      .nullable()
                      .describe('説明'),
                    defaultSortBy: zod
                      .enum(['name', 'code'])
                      .describe('アイテム一覧のデフォルト並び順'),
                    itemsCount: zod
                      .int()
                      .min(
                        createRoleResponseTwoPermissionListItemGeneralMastersItemItemsCountMin,
                      )
                      .describe('アイテム数'),
                    initialDisplayCode: zod
                      .boolean()
                      .describe('コードを初期表示するか'),
                    initialDisplayCreatedAt: zod
                      .boolean()
                      .describe('作成日時を初期表示するか'),
                    initialDisplayDescription: zod
                      .boolean()
                      .describe('説明を初期表示するか'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                    fields: zod
                      .array(
                        zod
                          .object({
                            id: zod.uuid().describe('UUID'),
                            title: zod
                              .string()
                              .max(
                                createRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemTitleMax,
                              )
                              .describe('フィールド名'),
                            description: zod
                              .string()
                              .max(
                                createRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemDescriptionMax,
                              )
                              .nullable()
                              .describe('フィールドの説明'),
                            code: zod
                              .string()
                              .max(
                                createRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemCodeMax,
                              )
                              .describe('フィールドのコード'),
                            fieldType: zod
                              .enum([
                                'text',
                                'text_long',
                                'number',
                                'integer',
                                'checkbox',
                                'pull_down',
                                'date',
                              ])
                              .describe('フィールドの型'),
                            required: zod
                              .boolean()
                              .describe('必須項目かどうか'),
                            fieldOrder: zod
                              .int()
                              .describe('フィールドの表示順'),
                            visible: zod
                              .boolean()
                              .describe('管理者以外も閲覧可能な場合true'),
                            initialDisplay: zod
                              .boolean()
                              .describe('初期表示するか'),
                            options: zod
                              .array(zod.string())
                              .nullable()
                              .describe(
                                '選択肢。fieldTypeがcheckboxまたはpull_downのときのみ。',
                              ),
                            createdAt: zod.iso
                              .datetime({ offset: true })
                              .describe('作成日時'),
                            updatedAt: zod.iso
                              .datetime({ offset: true })
                              .describe('更新日時'),
                          })
                          .describe('汎用マスタのカスタムフィールド'),
                      )
                      .describe('カスタムフィールドの配列'),
                  })
                  .describe('汎用マスタ'),
              )
              .describe('管理対象の汎用マスタ'),
            teams: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    name: zod
                      .string()
                      .max(
                        createRoleResponseTwoPermissionListItemTeamsItemNameMax,
                      )
                      .describe('名前'),
                    fullName: zod.string().describe('上位組織を含む名前'),
                    code: zod
                      .string()
                      .max(
                        createRoleResponseTwoPermissionListItemTeamsItemCodeMax,
                      )
                      .describe('コード'),
                    notes: zod
                      .string()
                      .max(
                        createRoleResponseTwoPermissionListItemTeamsItemNotesMax,
                      )
                      .nullable()
                      .describe('管理用メモ'),
                    approveOnly: zod
                      .boolean()
                      .describe('承認専用チームかどうか'),
                    usersCount: zod
                      .int()
                      .min(
                        createRoleResponseTwoPermissionListItemTeamsItemUsersCountMin,
                      )
                      .describe('ユーザー数'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                  })
                  .describe('チーム'),
              )
              .describe('管理対象のチーム'),
          }),
        )
        .describe('権限のリスト'),
    }),
  )
  .describe('管理者ロールの詳細')

/**
 * 管理者ロールを一件取得します。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary 管理者ロールを取得
 */
export const GetRoleParams = zod.object({
  roleId: zod.uuid().describe('管理者ロールのUUID'),
})

export const getRoleResponseOneNameMax = 300

export const getRoleResponseOneUsersCountMin = 0

export const getRoleResponseTwoPermissionListItemFoldersItemNameMax = 300

export const getRoleResponseTwoPermissionListItemFoldersItemCodeMax = 100

export const getRoleResponseTwoPermissionListItemFoldersItemWorkflowsCountMin = 0

export const getRoleResponseTwoPermissionListItemFoldersItemRoutesCountMin = 0

export const getRoleResponseTwoPermissionListItemFoldersItemPipelinesCountMin = 0

export const getRoleResponseTwoPermissionListItemGeneralMastersItemCodeMax = 100

export const getRoleResponseTwoPermissionListItemGeneralMastersItemNameMax = 300

export const getRoleResponseTwoPermissionListItemGeneralMastersItemDescriptionMax = 10000

export const getRoleResponseTwoPermissionListItemGeneralMastersItemItemsCountMin = 0

export const getRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemTitleMax = 300

export const getRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemDescriptionMax = 10000

export const getRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemCodeMax = 100

export const getRoleResponseTwoPermissionListItemTeamsItemNameMax = 300

export const getRoleResponseTwoPermissionListItemTeamsItemCodeMax = 100

export const getRoleResponseTwoPermissionListItemTeamsItemNotesMax = 10000

export const getRoleResponseTwoPermissionListItemTeamsItemUsersCountMin = 0

export const GetRoleResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    name: zod.string().max(getRoleResponseOneNameMax).describe('名前'),
    editable: zod
      .boolean()
      .describe(
        '編集可能かどうか。「すべての管理者」のときだけfalseになります。',
      ),
    usersCount: zod
      .int()
      .min(getRoleResponseOneUsersCountMin)
      .describe('この管理者ロールに所属するユーザー数'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('管理者ロール')
  .and(
    zod.object({
      permissionList: zod
        .array(
          zod.object({
            permission: zod
              .enum([
                'tenant',
                'billing',
                'integration',
                'security',
                'audit',
                'stats',
                'workflow',
                'route',
                'pipeline',
                'workflow_misc',
                'user',
                'team',
                'role',
                'master',
                'master_read',
                'ticket_read',
                'ticket_write',
                'label',
                'automation',
              ])
              .describe('権限タイプ'),
            restricted: zod
              .boolean()
              .describe('管理対象が制限されている場合true'),
            folders: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    name: zod
                      .string()
                      .max(
                        getRoleResponseTwoPermissionListItemFoldersItemNameMax,
                      )
                      .describe('名前'),
                    fullName: zod
                      .string()
                      .describe('フルネーム（ルートフォルダからのパス）'),
                    code: zod
                      .string()
                      .max(
                        getRoleResponseTwoPermissionListItemFoldersItemCodeMax,
                      )
                      .describe('コード'),
                    description: zod.string().nullable().describe('説明'),
                    workflowsCount: zod
                      .int()
                      .min(
                        getRoleResponseTwoPermissionListItemFoldersItemWorkflowsCountMin,
                      )
                      .describe('フォルダ内のワークフロー数'),
                    routesCount: zod
                      .int()
                      .min(
                        getRoleResponseTwoPermissionListItemFoldersItemRoutesCountMin,
                      )
                      .describe('フォルダ内の経路数'),
                    pipelinesCount: zod
                      .int()
                      .min(
                        getRoleResponseTwoPermissionListItemFoldersItemPipelinesCountMin,
                      )
                      .describe('フォルダ内のパイプライン数'),
                    editable: zod.boolean().describe('編集可能かどうか'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                  })
                  .describe('フォルダ'),
              )
              .describe('管理対象のフォルダ'),
            generalMasters: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    code: zod
                      .string()
                      .max(
                        getRoleResponseTwoPermissionListItemGeneralMastersItemCodeMax,
                      )
                      .describe('コード'),
                    name: zod
                      .string()
                      .max(
                        getRoleResponseTwoPermissionListItemGeneralMastersItemNameMax,
                      )
                      .describe('名前'),
                    description: zod
                      .string()
                      .max(
                        getRoleResponseTwoPermissionListItemGeneralMastersItemDescriptionMax,
                      )
                      .nullable()
                      .describe('説明'),
                    defaultSortBy: zod
                      .enum(['name', 'code'])
                      .describe('アイテム一覧のデフォルト並び順'),
                    itemsCount: zod
                      .int()
                      .min(
                        getRoleResponseTwoPermissionListItemGeneralMastersItemItemsCountMin,
                      )
                      .describe('アイテム数'),
                    initialDisplayCode: zod
                      .boolean()
                      .describe('コードを初期表示するか'),
                    initialDisplayCreatedAt: zod
                      .boolean()
                      .describe('作成日時を初期表示するか'),
                    initialDisplayDescription: zod
                      .boolean()
                      .describe('説明を初期表示するか'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                    fields: zod
                      .array(
                        zod
                          .object({
                            id: zod.uuid().describe('UUID'),
                            title: zod
                              .string()
                              .max(
                                getRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemTitleMax,
                              )
                              .describe('フィールド名'),
                            description: zod
                              .string()
                              .max(
                                getRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemDescriptionMax,
                              )
                              .nullable()
                              .describe('フィールドの説明'),
                            code: zod
                              .string()
                              .max(
                                getRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemCodeMax,
                              )
                              .describe('フィールドのコード'),
                            fieldType: zod
                              .enum([
                                'text',
                                'text_long',
                                'number',
                                'integer',
                                'checkbox',
                                'pull_down',
                                'date',
                              ])
                              .describe('フィールドの型'),
                            required: zod
                              .boolean()
                              .describe('必須項目かどうか'),
                            fieldOrder: zod
                              .int()
                              .describe('フィールドの表示順'),
                            visible: zod
                              .boolean()
                              .describe('管理者以外も閲覧可能な場合true'),
                            initialDisplay: zod
                              .boolean()
                              .describe('初期表示するか'),
                            options: zod
                              .array(zod.string())
                              .nullable()
                              .describe(
                                '選択肢。fieldTypeがcheckboxまたはpull_downのときのみ。',
                              ),
                            createdAt: zod.iso
                              .datetime({ offset: true })
                              .describe('作成日時'),
                            updatedAt: zod.iso
                              .datetime({ offset: true })
                              .describe('更新日時'),
                          })
                          .describe('汎用マスタのカスタムフィールド'),
                      )
                      .describe('カスタムフィールドの配列'),
                  })
                  .describe('汎用マスタ'),
              )
              .describe('管理対象の汎用マスタ'),
            teams: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    name: zod
                      .string()
                      .max(getRoleResponseTwoPermissionListItemTeamsItemNameMax)
                      .describe('名前'),
                    fullName: zod.string().describe('上位組織を含む名前'),
                    code: zod
                      .string()
                      .max(getRoleResponseTwoPermissionListItemTeamsItemCodeMax)
                      .describe('コード'),
                    notes: zod
                      .string()
                      .max(
                        getRoleResponseTwoPermissionListItemTeamsItemNotesMax,
                      )
                      .nullable()
                      .describe('管理用メモ'),
                    approveOnly: zod
                      .boolean()
                      .describe('承認専用チームかどうか'),
                    usersCount: zod
                      .int()
                      .min(
                        getRoleResponseTwoPermissionListItemTeamsItemUsersCountMin,
                      )
                      .describe('ユーザー数'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                  })
                  .describe('チーム'),
              )
              .describe('管理対象のチーム'),
          }),
        )
        .describe('権限のリスト'),
    }),
  )
  .describe('管理者ロールの詳細')

/**
 * 管理者ロールを更新します。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary 管理者ロールを更新
 */
export const UpdateRoleParams = zod.object({
  roleId: zod.uuid().describe('管理者ロールのUUID'),
})

export const UpdateRoleBody = zod
  .object({
    name: zod.string().optional().describe('名前'),
    permissionList: zod
      .array(
        zod.object({
          permission: zod
            .enum([
              'tenant',
              'billing',
              'integration',
              'security',
              'audit',
              'stats',
              'workflow',
              'route',
              'pipeline',
              'workflow_misc',
              'user',
              'team',
              'role',
              'master',
              'master_read',
              'ticket_read',
              'ticket_write',
              'label',
              'automation',
            ])
            .describe('権限タイプ'),
          restricted: zod.boolean().describe('管理対象を制限する場合true'),
          folderIds: zod
            .array(zod.uuid())
            .optional()
            .describe(
              '管理対象のフォルダID。同一IDの重複指定は不可（大文字小文字の表記違いも同一IDとして扱う）。',
            ),
          generalMasterIds: zod
            .array(zod.uuid())
            .optional()
            .describe(
              '管理対象の汎用マスタID。同一IDの重複指定は不可（大文字小文字の表記違いも同一IDとして扱う）。',
            ),
          teamIds: zod
            .array(zod.uuid())
            .optional()
            .describe(
              '管理対象のチームID。同一IDの重複指定は不可（大文字小文字の表記違いも同一IDとして扱う）。',
            ),
        }),
      )
      .optional()
      .describe('権限リスト'),
  })
  .describe('管理者ロールを更新するときのrequest body')

export const updateRoleResponseOneNameMax = 300

export const updateRoleResponseOneUsersCountMin = 0

export const updateRoleResponseTwoPermissionListItemFoldersItemNameMax = 300

export const updateRoleResponseTwoPermissionListItemFoldersItemCodeMax = 100

export const updateRoleResponseTwoPermissionListItemFoldersItemWorkflowsCountMin = 0

export const updateRoleResponseTwoPermissionListItemFoldersItemRoutesCountMin = 0

export const updateRoleResponseTwoPermissionListItemFoldersItemPipelinesCountMin = 0

export const updateRoleResponseTwoPermissionListItemGeneralMastersItemCodeMax = 100

export const updateRoleResponseTwoPermissionListItemGeneralMastersItemNameMax = 300

export const updateRoleResponseTwoPermissionListItemGeneralMastersItemDescriptionMax = 10000

export const updateRoleResponseTwoPermissionListItemGeneralMastersItemItemsCountMin = 0

export const updateRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemTitleMax = 300

export const updateRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemDescriptionMax = 10000

export const updateRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemCodeMax = 100

export const updateRoleResponseTwoPermissionListItemTeamsItemNameMax = 300

export const updateRoleResponseTwoPermissionListItemTeamsItemCodeMax = 100

export const updateRoleResponseTwoPermissionListItemTeamsItemNotesMax = 10000

export const updateRoleResponseTwoPermissionListItemTeamsItemUsersCountMin = 0

export const UpdateRoleResponse = zod
  .object({
    id: zod.uuid().describe('UUID'),
    name: zod.string().max(updateRoleResponseOneNameMax).describe('名前'),
    editable: zod
      .boolean()
      .describe(
        '編集可能かどうか。「すべての管理者」のときだけfalseになります。',
      ),
    usersCount: zod
      .int()
      .min(updateRoleResponseOneUsersCountMin)
      .describe('この管理者ロールに所属するユーザー数'),
    createdAt: zod.iso.datetime({ offset: true }).describe('作成日時'),
    updatedAt: zod.iso.datetime({ offset: true }).describe('更新日時'),
  })
  .describe('管理者ロール')
  .and(
    zod.object({
      permissionList: zod
        .array(
          zod.object({
            permission: zod
              .enum([
                'tenant',
                'billing',
                'integration',
                'security',
                'audit',
                'stats',
                'workflow',
                'route',
                'pipeline',
                'workflow_misc',
                'user',
                'team',
                'role',
                'master',
                'master_read',
                'ticket_read',
                'ticket_write',
                'label',
                'automation',
              ])
              .describe('権限タイプ'),
            restricted: zod
              .boolean()
              .describe('管理対象が制限されている場合true'),
            folders: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    name: zod
                      .string()
                      .max(
                        updateRoleResponseTwoPermissionListItemFoldersItemNameMax,
                      )
                      .describe('名前'),
                    fullName: zod
                      .string()
                      .describe('フルネーム（ルートフォルダからのパス）'),
                    code: zod
                      .string()
                      .max(
                        updateRoleResponseTwoPermissionListItemFoldersItemCodeMax,
                      )
                      .describe('コード'),
                    description: zod.string().nullable().describe('説明'),
                    workflowsCount: zod
                      .int()
                      .min(
                        updateRoleResponseTwoPermissionListItemFoldersItemWorkflowsCountMin,
                      )
                      .describe('フォルダ内のワークフロー数'),
                    routesCount: zod
                      .int()
                      .min(
                        updateRoleResponseTwoPermissionListItemFoldersItemRoutesCountMin,
                      )
                      .describe('フォルダ内の経路数'),
                    pipelinesCount: zod
                      .int()
                      .min(
                        updateRoleResponseTwoPermissionListItemFoldersItemPipelinesCountMin,
                      )
                      .describe('フォルダ内のパイプライン数'),
                    editable: zod.boolean().describe('編集可能かどうか'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                  })
                  .describe('フォルダ'),
              )
              .describe('管理対象のフォルダ'),
            generalMasters: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    code: zod
                      .string()
                      .max(
                        updateRoleResponseTwoPermissionListItemGeneralMastersItemCodeMax,
                      )
                      .describe('コード'),
                    name: zod
                      .string()
                      .max(
                        updateRoleResponseTwoPermissionListItemGeneralMastersItemNameMax,
                      )
                      .describe('名前'),
                    description: zod
                      .string()
                      .max(
                        updateRoleResponseTwoPermissionListItemGeneralMastersItemDescriptionMax,
                      )
                      .nullable()
                      .describe('説明'),
                    defaultSortBy: zod
                      .enum(['name', 'code'])
                      .describe('アイテム一覧のデフォルト並び順'),
                    itemsCount: zod
                      .int()
                      .min(
                        updateRoleResponseTwoPermissionListItemGeneralMastersItemItemsCountMin,
                      )
                      .describe('アイテム数'),
                    initialDisplayCode: zod
                      .boolean()
                      .describe('コードを初期表示するか'),
                    initialDisplayCreatedAt: zod
                      .boolean()
                      .describe('作成日時を初期表示するか'),
                    initialDisplayDescription: zod
                      .boolean()
                      .describe('説明を初期表示するか'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                    fields: zod
                      .array(
                        zod
                          .object({
                            id: zod.uuid().describe('UUID'),
                            title: zod
                              .string()
                              .max(
                                updateRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemTitleMax,
                              )
                              .describe('フィールド名'),
                            description: zod
                              .string()
                              .max(
                                updateRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemDescriptionMax,
                              )
                              .nullable()
                              .describe('フィールドの説明'),
                            code: zod
                              .string()
                              .max(
                                updateRoleResponseTwoPermissionListItemGeneralMastersItemFieldsItemCodeMax,
                              )
                              .describe('フィールドのコード'),
                            fieldType: zod
                              .enum([
                                'text',
                                'text_long',
                                'number',
                                'integer',
                                'checkbox',
                                'pull_down',
                                'date',
                              ])
                              .describe('フィールドの型'),
                            required: zod
                              .boolean()
                              .describe('必須項目かどうか'),
                            fieldOrder: zod
                              .int()
                              .describe('フィールドの表示順'),
                            visible: zod
                              .boolean()
                              .describe('管理者以外も閲覧可能な場合true'),
                            initialDisplay: zod
                              .boolean()
                              .describe('初期表示するか'),
                            options: zod
                              .array(zod.string())
                              .nullable()
                              .describe(
                                '選択肢。fieldTypeがcheckboxまたはpull_downのときのみ。',
                              ),
                            createdAt: zod.iso
                              .datetime({ offset: true })
                              .describe('作成日時'),
                            updatedAt: zod.iso
                              .datetime({ offset: true })
                              .describe('更新日時'),
                          })
                          .describe('汎用マスタのカスタムフィールド'),
                      )
                      .describe('カスタムフィールドの配列'),
                  })
                  .describe('汎用マスタ'),
              )
              .describe('管理対象の汎用マスタ'),
            teams: zod
              .array(
                zod
                  .object({
                    id: zod.uuid().describe('UUID'),
                    name: zod
                      .string()
                      .max(
                        updateRoleResponseTwoPermissionListItemTeamsItemNameMax,
                      )
                      .describe('名前'),
                    fullName: zod.string().describe('上位組織を含む名前'),
                    code: zod
                      .string()
                      .max(
                        updateRoleResponseTwoPermissionListItemTeamsItemCodeMax,
                      )
                      .describe('コード'),
                    notes: zod
                      .string()
                      .max(
                        updateRoleResponseTwoPermissionListItemTeamsItemNotesMax,
                      )
                      .nullable()
                      .describe('管理用メモ'),
                    approveOnly: zod
                      .boolean()
                      .describe('承認専用チームかどうか'),
                    usersCount: zod
                      .int()
                      .min(
                        updateRoleResponseTwoPermissionListItemTeamsItemUsersCountMin,
                      )
                      .describe('ユーザー数'),
                    createdAt: zod.iso
                      .datetime({ offset: true })
                      .describe('作成日時'),
                    updatedAt: zod.iso
                      .datetime({ offset: true })
                      .describe('更新日時'),
                  })
                  .describe('チーム'),
              )
              .describe('管理対象のチーム'),
          }),
        )
        .describe('権限のリスト'),
    }),
  )
  .describe('管理者ロールの詳細')

/**
 * 管理者ロールを削除します。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary 管理者ロールを削除
 */
export const DeleteRoleParams = zod.object({
  roleId: zod.uuid().describe('管理者ロールのUUID'),
})

export const DeleteRoleResponse = zod.unknown()

/**
 * 管理者ロールにメンバーを追加します。最大10人まで複数のメンバーを同時に追加可能です。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary 管理者ロールにメンバーを追加
 */
export const CreateRoleMembersParams = zod.object({
  roleId: zod.uuid().describe('管理者ロールのUUID'),
})

export const createRoleMembersBodyUserIdsMin = 1
export const createRoleMembersBodyUserIdsMax = 10

export const CreateRoleMembersBody = zod.object({
  userIds: zod
    .array(zod.uuid())
    .min(createRoleMembersBodyUserIdsMin)
    .max(createRoleMembersBodyUserIdsMax)
    .describe('ユーザーUUIDの配列'),
})

export const CreateRoleMembersResponse = zod.unknown()

/**
 * 管理者ロールのメンバー一覧を取得します。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary 管理者ロールのメンバー一覧を取得
 */
export const ListRoleMembersParams = zod.object({
  roleId: zod.uuid().describe('管理者ロールのUUID'),
})

export const listRoleMembersQueryPageDefault = 1
export const listRoleMembersQueryPageMin = 1

export const listRoleMembersQueryPerPageDefault = 25
export const listRoleMembersQueryPerPageMin = 1
export const listRoleMembersQueryPerPageMax = 100

export const ListRoleMembersQueryParams = zod.object({
  page: zod
    .int()
    .min(listRoleMembersQueryPageMin)
    .default(listRoleMembersQueryPageDefault)
    .describe('ページ'),
  perPage: zod
    .int()
    .min(listRoleMembersQueryPerPageMin)
    .max(listRoleMembersQueryPerPageMax)
    .default(listRoleMembersQueryPerPageDefault)
    .describe('1ページあたりの件数'),
})

export const listRoleMembersResponseEmailMax = 254

export const listRoleMembersResponseCodeMax = 100

export const listRoleMembersResponseFirstNameMax = 255

export const listRoleMembersResponseLastNameMax = 255

export const listRoleMembersResponseFullNameMax = 255

export const listRoleMembersResponseEmployeeIdMax = 30

export const ListRoleMembersResponseItem = zod
  .object({
    id: zod.uuid().describe('UUID'),
    email: zod
      .email()
      .max(listRoleMembersResponseEmailMax)
      .describe('メールアドレス'),
    code: zod.string().max(listRoleMembersResponseCodeMax).describe('コード'),
    firstName: zod
      .string()
      .max(listRoleMembersResponseFirstNameMax)
      .describe('名'),
    lastName: zod
      .string()
      .max(listRoleMembersResponseLastNameMax)
      .describe('姓'),
    fullName: zod
      .string()
      .max(listRoleMembersResponseFullNameMax)
      .describe('フルネーム'),
    employeeId: zod
      .string()
      .max(listRoleMembersResponseEmployeeIdMax)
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
export const ListRoleMembersResponse = zod.array(ListRoleMembersResponseItem)

/**
 * 管理者ロールからメンバーを削除します。
 *
 * このAPIの実行には、ロールの管理権限が必要です。
 * @summary 管理者ロールからメンバーを削除
 */
export const DeleteRoleMemberParams = zod.object({
  roleId: zod.uuid().describe('管理者ロールのUUID'),
  userId: zod.string().describe('ユーザーのUUIDまたはコード'),
})

export const DeleteRoleMemberResponse = zod.unknown()
