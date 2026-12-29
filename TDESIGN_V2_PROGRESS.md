# TDesign 风格 v2 分阶段进度

本文件只记录 TDesign 风格 v2 的导入和验收状态。v1 原有 FS/Iconfont 图标仍以 `ICON_REDRAW_PROGRESS.md` 为准，两套规范不得混用。

## 版本边界

- v1.0：Git 标签 `v1.0.0`，提交 `920aca8`。
- v2 开发分支：`codex/tdesign-v2`。
- 现有描边工具已发布；新增面性分类须先完成本地预览并由用户确认，再进入下一类。
- 面性图标按当前工具的分类逐批导入；首批「智能」完成本地检查后等待用户确认，再开始下一类。
- 根据首批反馈补齐「智能阅读、智能编辑一、智能编辑二、智能终端二」的圆角控制：编辑图标的笔身从复合路径中单独标记，书页左上角改为可调尖角母版；终端保留外框可调、星标和孔洞固定。浏览器逐枚比较圆角 `0/3/6`，并核对复制 SVG 与预览使用同一圆角路径。
- 用户指出指定角位仍未响应：终端二的顶部横向矩形是独立的第二条路径，现已补为可调外轮廓；两支笔的右端在 `Z` 前用 `L` 显式返回起点，旧算法把闭合边当零长度跳过，现按真实入射边生成右端圆角。新增定向回归检查，浏览器在圆角 `3` 时确认终端上下两条外轮廓均变化、两支笔右端生成弧线，星标与孔洞不变。

## 当前阶段

| 状态 | 样式 / 分类 | 数量 | 图标 |
| --- | --- | ---: | --- |
| 用户已确认 | 面性 / 智能 | 21 | ai-1-filled、ai-article-filled、ai-book-open-filled、ai-chart-bar-filled、ai-coordinate-system-filled、ai-edit-1-filled、ai-edit-filled、ai-education-filled、ai-git-branch-filled、ai-image-1-filled、ai-image-filled、ai-layout-filled、ai-music-filled、ai-search-filled、ai-terminal-1-filled、ai-terminal-filled、ai-tool-filled、ai-video-filled、robot-1-filled、robot-2-filled、robot-filled |
| 用户已确认 | 面性 / 行动 | 133 | 腾讯官方 `manifest.filled.Action` 中与现有描边项对应的全部图标；源文件见 `src/tdesign-action-filled-icons.ts` |
| 用户已确认 | 面性 / 警报 | 15 | check-circle-filled、close-circle-filled、close-octagon-filled、delete-time-filled、error-circle-filled、error-triangle-filled、help-circle-filled、info-circle-filled、minus-circle-filled、notification-add-filled、notification-error-filled、notification-filled、shield-error-filled、time-filled、no-result-filled |
| 当前批待用户确认 | 面性 / 箭头 | 22 | arrow-down-circle-filled、arrow-down-rectangle-filled、arrow-left-circle-filled、arrow-left-down-circle-filled、arrow-left-right-circle-filled、arrow-left-up-circle-filled、arrow-right-circle-filled、arrow-right-down-circle-filled、arrow-right-up-circle-filled、arrow-triangle-down-filled、arrow-triangle-up-filled、arrow-up-circle-filled、arrow-up-down-circle-filled、backtop-rectangle-filled、chevron-down-circle-filled、chevron-down-rectangle-filled、chevron-left-circle-filled、chevron-left-rectangle-filled、chevron-right-circle-filled、chevron-right-rectangle-filled、chevron-up-circle-filled、chevron-up-rectangle-filled |
| 用户已确认 | 描边 / 智能 | 25 | ai、ai-1、ai-article、ai-book-open、ai-chart-bar、ai-coordinate-system、ai-cut、ai-edit、ai-edit-1、ai-education、ai-git-branch、ai-image、ai-image-1、ai-layout、ai-music、ai-screenshot、ai-search、ai-terminal、ai-terminal-1、ai-textformat-italic、ai-tool、ai-video、robot、robot-1、robot-2 |
| 用户已确认 | 描边 / 行动 | 164 | ability-open、accessibility、add、address-book、alarm、alarm-add、alarm-off、analytics、anchor、api、article、assignment、assignment-checked、assignment-code、assignment-error、assignment-user、backup、barcode、book、bookmark、bookmark-add、bookmark-checked、bookmark-double、bookmark-minus、browse、browse-gallery、browse-off、bug-report、calendar-1、calendar-2、calendar-3、calendar-edit、calendar-event、cardmembership、cart、cart-add、chart、chart-add、chat-bubble-help、check、check-double、close、close-rectangle、collection-1、color-invert、contribute、copyright、correct、creditcard、creditcard-add、creditcard-off、currency-exchange、dashboard-1、delete、delete-1、edit、edit-off、explore、explore-off、export、extension、extension-off、fact-check、file-attachment、file-restore、fingerprint、flag、flag-1、flag-2、flag-3、flight-landing、flight-takeoff、flip-to-back、flip-to-front、gift、grid-add、grid-view、heart、help-rectangle、high-level、history、history-setting、home、https、import、install-desktop、install-mobile、institution、institution-checked、internet、jump、jump-double、jump-off、key、leaderboard、lightbulb、lightbulb-circle、lighting-circle、location-1、lock-checked、lock-off、lock-on、lock-time、mark-as-unread、mobile-blocked、mobile-list、mobile-shortcut、mode-embedding、module、money、move、notification-circle、outbox、page-included、pending、percent、poweroff、print、radar、refresh、remove、rocket、saving-pot、search、search-error、secured、send、send-1、send-cancel、sensors、sensors-off、server、setting、setting-1、shop、star-1、star、sticky-note、store、support、task-add-1、task-checked-1、terminal-rectangle-1、theaters、thumb-down、thumb-up、tools、tools-circle、translate、translate-1、trending-down、trending-up、vehicle、verified、view-agenda、view-in-ar、wallet、wealth、wealth-1、work、work-history、work-off、zoom-in、zoom-out |
| 用户已确认 | 描边 / 警报 | 15 | check-circle、close-circle、close-octagon、delete-time、error-circle、error-triangle、help-circle、info-circle、minus-circle、no-result、notification、notification-add、notification-error、shield-error、time |
| 用户已确认 | 描边 / 箭头 | 86 | arrow-down、arrow-down-circle、arrow-down-rectangle、arrow-left、arrow-left-circle、arrow-left-down、arrow-left-down-circle、arrow-left-right-1、arrow-left-right-2、arrow-left-right-3、arrow-left-right-circle、arrow-left-up、arrow-left-up-circle、arrow-right、arrow-right-circle、arrow-right-down、arrow-right-down-circle、arrow-right-up、arrow-right-up-circle、arrow-triangle-down、arrow-triangle-up、arrow-up、arrow-up-circle、arrow-up-down-1、arrow-up-down-2、arrow-up-down-3、arrow-up-down-circle、backtop、backtop-rectangle、caret-down、caret-down-small、caret-left、caret-left-small、caret-right、caret-right-small、caret-up、caret-up-small、chevron-down、chevron-down-circle、chevron-down-double、chevron-down-double-s、chevron-down-rectangle、chevron-down-s、chevron-left、chevron-left-circle、chevron-left-double、chevron-left-double-s、chevron-left-rectangle、chevron-left-s、chevron-right、chevron-right-circle、chevron-right-double、chevron-right-double-s、chevron-right-rectangle、chevron-right-s、chevron-up、chevron-up-circle、chevron-up-double、chevron-up-double-s、chevron-up-rectangle、chevron-up-s、download、enter、expand-horizontal、expand-vertical、fullscreen-1、fullscreen-2、fullscreen-exit、fullscreen-exit-1、highlight、login、logout、move-1、order-adjustment-column、rollback、rollfront、shrink-horizontal、shrink-vertical、size-change、swap、swap-left、swap-right、unfold-less、unfold-more、upload、fullscreen |
| 用户要求跳过（未导入） | 描边 / 品牌 | 40 | — |
| 用户要求跳过（未导入） | 描边 / 建筑 | 103 | — |
| 用户已确认 | 描边 / 图表 | 44 | activity、calculation、chart-3d、chart-analytics、chart-area、chart-area-multi、chart-bar、chart-bubble、chart-column、chart-combo、chart-draw-io、chart-line、chart-line-board、chart-line-data、chart-line-data-1、chart-line-multi、chart-maximum、chart-median、chart-minimum、chart-pie、chart-radar、chart-radial、chart-ring、chart-ring-1、chart-scatter、chart-stacked、fork、mind-map、object-storage、sequence、table、table-add、table-split、tree-catalog、tree-round-dot、tree-round-dot-vertical、tree-square-dot、tree-square-dot-vertical、usercase、usercase-link、view-gantt、view-image、view-organization、tree-list |
| 用户已确认 | 描边 / 沟通 | 22 | chat、chat-add、chat-bubble、chat-bubble-history、chat-bubble-locked、chat-bubble-smile、chat-checked、chat-clear、chat-double、chat-error、chat-heart、chat-message、chat-off、chat-poll、chat-setting、dialog-history、forum、mentioned、questionnaire、questionnaire-double、tips、tips-double |
| 用户已确认 | 描边 / 组件 | 39 | button、calendar、card、chat-bubble-error、column-layout、component-breadcrumb、component-checkbox、component-divider-horizontal、component-divider-vertical、component-dropdown、component-grid、component-input、component-layout、component-radio、component-space、component-steps、component-steps-1、component-stickytool、component-switch、data-display、expand-down、expand-up、form、horizontal、icon、image-carousel、link、link-unlink、menu、page-head、page-tab、scroll-bar、slideshow、tab、table-2、tag、tag-state、typography、vertical |
| 用户已确认 | 描边 / 设计 | 43 | anticlockwise、artboard、brush、clear-formatting-1、collage、contrast、cut、dividers-1、draft、drag-drop、drag-move、edit-1、edit-2、fill-color、focus、format-horizontal-align-bottom、format-horizontal-align-center、format-horizontal-align-top、frame-1、ink、layers、layout、measurement-2、mirror、mosaic、palette-1、pen、pen-ball、pen-brush、pen-fluorescence、pen-mark、pen-quill、placeholder、root-list、rotation、screenshot、sip、slice、table-1、textbox、transform-1、transform-3、view-column |
| 用户已确认 | 描边 / 开发 | 27 | braces、brackets、bug、code、code-1、code-off、command、css3、cursor、flowchart、git-branch、git-commit、git-commit-1、git-merge、git-pull-request、git-repository、git-repository-commits、git-repository-private、graphviz、html5、mermaid、parentheses、plantuml、sitemap、terminal、terminal-rectangle、terminal-window |
| 用户已确认 | 描边 / 设备 | 74 | airplay-wave、audio、automation、barcode-1、base-station、battery、battery-add、battery-charging、battery-low、bluetooth、call、call-1、call-cancel、call-forwarded、call-incoming、call-off、camera、camera-off、cast、cpu、data、data-base、data-checked、data-error、data-search、desktop、desktop-1、device、film、flashlight、gamepad、gps、hard-drive、hotspot-wave、install、keyboard、laptop、mobile、mobile-vibrate、mode-dark、mode-light、mode-preview、mouse、phone-locked、phone-search、precise-monitor、qrcode、remote-wave、rotate、rotate-locked、router-wave、rss、save、scan、sd-card、sensors-1、sim-card、sim-card-1、sim-card-2、tablet、tv、tv-1、tv-2、uninstall、usb、video-camera、watch、widget、wifi、wifi-1、wifi-no、wifi-off、wifi-off-1、keyboard-1 |
| 用户已确认 | 描边 / 文档 | 67 | abstract、add-circle、align-bottom、align-top、align-vertical、attach、attachment-list、automatic-numbering、bulletpoint、chat-bubble-1、chat-bubble-add、chinese-rectangle、clear、clear-formatting、collapsible-block、cut-1、document-location、document-popular、document-update、english-rectangle、error、file-edit、filter-1、font-background、format-painter、format-vertical-align-center、format-vertical-align-left、format-vertical-align-right、frame、functions、hashtag、help、highlighted-block、indent-left、indent-right、japanese-rectangle、korean-rectangle、line-height、list-bug、list-demand、member、merge-cells、mode-text、order、order-ascending、order-descending、order-list、quote、seal、share-1、space、subscript、summary、superscript、text、text-drawing、text-style、textformat-bold、textformat-color、textformat-italic、textformat-longer、textformat-shorter、textformat-strikethrough、textformat-underline、textformat-wrap、view-list、divider-1 |
| 用户要求跳过（未导入） | 描边 / 其他 | 0 | — |
| 用户要求跳过（未导入） | 描边 / 表情 | 47 | — |
| 用户已确认 | 描边 / 文件 | 96 | bill、book-open、book-unknown、catalog、catalog-1、certificate、cloud-download、cloud-upload、collection、constraint、copy、coupon、course、discount、discount-list、download-1、file、file-1、file-add、file-add-1、file-blocked、file-code、file-code-1、file-copy、file-csv、file-download、file-excel、file-export、file-icon、file-image、file-import、file-json、file-locked、file-markdown、file-minus、file-music、file-onenote、file-outlook、file-paste、file-pdf、file-powerpoint、file-safety、file-search、file-setting、file-teams、file-transmit、file-transmit-double、file-txt、file-unknown、file-unlocked、file-word、file-yaml、file-zip、folder、folder-1、folder-add、folder-add-1、folder-blocked、folder-details、folder-export、folder-import、folder-locked、folder-minus、folder-move、folder-off、folder-open、folder-open-1、folder-search、folder-setting、folder-shared、folder-unlocked、folder-zip、hd、link-1、link-transform、media-library、music-1、music-2、paste、rename、screen-4k、subtitle、task、task-1、task-add、task-checked、task-double、task-error、task-location、task-marked、task-setting、task-time、task-visible、template、ticket、upload-1 |
| 用户要求跳过（未导入） | 描边 / 食品 | 54 | — |
| 用户要求跳过（未导入） | 描边 / 手势 | 33 | — |
| 当前批待用户确认 | 描边 / 图片 | 36 | adjustment、animation、animation-1、brightness、brightness-1、center-focus-strong、circle、contrast-1、exposure、face-retouching、fill-color-1、filter-2、filter-3、highlight-1、image、image-1、image-add、image-edit、image-error、image-off、image-search、markup、measurement、measurement-1、palette、panorama-horizontal、panorama-vertical、pantone、portrait、rectangle、round、saturation、sharpness、transform、transform-2、visual-recognition |
| 用户要求跳过（未导入） | 描边 / 字母 | 26 | — |
| 当前批待用户确认 | 描边 / 地图 | 51 | camera-2、compass、compass-1、downscale、earth、indicator、location、location-enlargement、location-error、location-parking-place、location-reduction、location-setting、map、map-3d、map-add、map-aiming、map-blocked、map-bubble、map-cancel、map-chat、map-checked、map-collection、map-connection、map-distance、map-double、map-edit、map-grid、map-information、map-information-1、map-information-2、map-location、map-locked、map-marked、map-navigation、map-outline、map-route-planning、map-ruler、map-safety、map-search、map-search-1、map-setting、map-unlocked、mobile-navigation、navigation-arrow、pin、street-road、street-road-1、subway-line、traffic、traffic-events、upscale |
| 用户要求跳过（未导入） | 描边 / 数学 | 33 | — |
| 当前批待用户确认 | 描边 / 媒体 | 60 | backward、calculator、camera-1、cd、dart-board、download-2、dv、dvd、earphone、film-1、forward、gamepad-1、guitar、ipod、loudspeaker、microphone、microphone-1、microphone-2、movie-clapper、music、music-rectangle-add、next、page-first、page-last、pause、pause-circle-stroke、piano、play-chart、play-circle-stroke、play-circle-stroke-add、play-demo、play-rectangle、previous、radio-1、radio-2、replay、screen-mirroring、screencast、sd-card-1、sensors-2、shutter、sonic、sound、sound-down、sound-high、sound-low、sound-mute、sound-mute-1、sound-up、stop-circle-stroke、tape、video、video-camera-1、video-camera-2、video-camera-dollar、video-camera-minus、video-camera-music、video-camera-off、video-library、voice-wave |
| 用户要求跳过（未导入） | 描边 / 数字 | 24 | — |
| 当前批待用户确认 | 描边 / 系统 | 47 | add-rectangle、app、application、check-rectangle、control-platform、dashboard、ellipsis、filter、filter-clear、filter-off、filter-sort、hard-disk-storage、hourglass、load、mail、menu-application、menu-fold、menu-unfold、minus-rectangle、more、queue、relativity、service、share、shortcut、system-2、system-3、system-application、system-blocked、system-code、system-components、system-coordinate、system-device、system-interface、system-location、system-locked、system-log、system-marked、system-messages、system-regulation、system-search、system-setting、system-storage、system-sum、system-unlocked、view-module、web |
| 当前批待用户确认 | 描边 / 用户 | 44 | certificate-1、cooperate、education、flag-4、gender-female、gender-male、personal-information、user、user-1、user-add、user-arrow-down、user-arrow-left、user-arrow-right、user-arrow-up、user-avatar、user-blocked、user-business、user-checked、user-checked-1、user-circle、user-clear、user-error-1、user-invisible、user-list、user-locked、user-marked、user-password、user-safety、user-search、user-setting、user-talk、user-talk-1、user-talk-off-1、user-time、user-transmit、user-unknown、user-unlocked、user-vip、user-visible、usergroup、usergroup-add、usergroup-circle、usergroup-clear、verify |
| 用户要求跳过（未导入） | 描边 / 天气 | 29 | — |

## 实现约束

- 参考图生成链路已将 Keyline 分类与完整矩形外框识别分开：近方形的斜盖箱体仍可使用方形 Keyline，但不能触发“整幅外接框必须有四个直角顶点”的校验。自动补角只处理可调矩形边角，保留顶部结构斜边；失败重试提示也要求保留箱盖、屋顶和透视斜边。参考图中的可调圆角仍统一以直角母版绘制，页面参数控制最终圆角。
- 对参考图本身只有一个连通主体的图形，生成器会把误拆到 `stroke2` 且与主体中心线相接的核心细节归回 `stroke1`，避免把贴环节点误当成必须隔开 `3.5px` 的状态图形。二次修正失败时界面显示简洁的生成失败提示，具体校验原因只保留在开发控制台。
- 针对斜盖箱体、贴环节点和带勾夹板的连续报错，生成规范已改为“提取参考拓扑 → 区分结构斜边与可调圆角 → 选 Keyline 并等比适配 → 按连接关系分层 → 自动调整独立细节留白 → 复测或局部重绘”。已删除“间距不足立即拒绝”等与自动修正目标冲突的描述；独立细节的修正搜索已扩展到更大内腔范围，且失败界面不再显示内部距离数值。
- 居中夹板标签现在与真正的连续顶边分开识别：顶部标签覆盖外框时，生成提示要求外框顶边在标签两侧中断，校验器不再用位图的横向连通像素强制要求隐藏的中间顶线。已有订单夹板母版 `M11 6H5V29H27V6H21` 正是左右顶边断开的结构。
- 新增库内复用优先规则：开始绘制前从已导入及已生成图标中按语义检索候选，将候选 SVG 路径与参考图一同交给生成器比较；结构相近时复制路径和分层作母版，只重绘差异。上传参考图时不再清空库内候选，也不让同名固定预设覆盖参考图。
- 仅上传参考图、不填写语义时也会检索当前图标库：先把图片和库内图标栅格化、裁去留白并归一化为 `32×32` 二值轮廓，按交并比取候选，再交给模型核对结构。库内栅格结果按图标对象缓存，减少重复生成时的检索耗时。
- 删除了以整枚 `stroke1` 外接框四角为依据的圆角硬校验。它曾把斜盖箱体等复合外形误当成必须填满四角的矩形；现在只对确认可调的局部边角做自动补角，顶部结构斜边继续保留。截图中的旧校验文案来自部署前已打开的页面脚本，更新后需刷新页面加载新资源。
- 修正生成图标视觉过大的尺寸逻辑：母版现在会按选定 Keyline 双向等比适配，超出时缩小、偏小时放大；近方形且存在开放子路径的图形还需结合外轮廓总线长判断是否真正稀疏，避免密实文档或箱体被误套 `28×28`。
- 已保存的旧版直线图标首次载入时会尝试同一尺寸归一化；只有修正后仍通过校验才替换母版，带固有曲线或固定家族母版的图标保持原几何。迁移标记随图标保存，避免每次打开页面重复计算。
- 修正单个居中夹片的形状分类：参考“计划”图标整图宽高比约 `0.91`，应归为垂直长方形而非方形；原先 `0.85–1.18` 的宽松方形范围及“有顶部凸片就强制方形”的覆盖会吞掉这个比例。现在方形范围收紧，单夹片保留整图分类，并将参考整体比例容差从 `15%` 收紧到 `7%`。

- v2 新绘制和新生成图标的唯一尺寸规范为 `TDESIGN_V2_STANDARD.md`：`32×32` 母版、四边 `2px` 出血位、`28×28` 最大绘制区，以及水平 `26×22`、方形 `24×24`、垂直 `22×26`、圆形 `28×28` 四套 Keyline。
- `32×32` 母版上的复合图标断口上限调整为 `2.5px`，仍按 `0.5px` 递增；其他输出尺寸随图形等比例缩放。
- Keyline 只作为视觉辅助线：按对象形象选择模板，必要时允许越过辅助线，禁止为了贴线改变物体比例。斜线使用 `45°` 或 `15°` 倍数，并同时检查实体与负形夹角；文字和三维透视图形的端部切面应与栅格或外轮廓相切。
- 来源为 TDesign Icons 官方仓库的 `svg/*.svg`，按 MIT 许可使用；版权声明见 `THIRD_PARTY_NOTICES.md`。
- 保留官方 `viewBox`、路径/图形元素顺序、2px 描边、`stroke-linecap="square"`、填充层几何和多层星标结构；描边模式的 `fill1 / fill2` 按官方网页逻辑动态设为透明。
- 不套用 v1 的单 `<path>`、32×32 Keyline、MasterGo 中心线或 Iconfont 轮廓导出规则。
- 默认 `/` 显示 v2 页面；v1 工作台及其源文件已移除。
- 点击图标复制独立 SVG；未导入内容不伪造图标数据。
- 左侧只显示当前类型下已经导入且有内容的分类。描边保留现有分类；面性首批仅显示「智能」。右侧「图标类型」可在描边与面性之间切换；描边保留单色/双色及线宽设置，面性使用填充颜色和可调外轮廓圆角。

## 验证记录

- `npm run build`：通过。
- `git diff --check`：通过。
- 按最新完整参考图修正页面结构：图标资源区固定居中 `1200px`，内部为 `113px` 左栏、`64px` 间隔、`670px` 六列图标区、`48px` 间隔和 `305px` 设置栏。
- 页面初版按 TDesign 原站显示为 `30×30px`；当前按产品要求把基础图标候选尺寸调整为 `32×32px`，名称仍为 `12px`、图标单元高仍为 `100px`。v2 新生成图标的 `32×32` 母版和四套 Keyline 已在 `TDESIGN_V2_STANDARD.md` 固化；官方导入图标继续保留原始 viewBox。
- 右侧配置新增 `16 / 24 / 32 / 48px` 四档图标尺寸，默认 `32px`；网格预览和复制 SVG 的外部尺寸同步变化，重置恢复 `32px`。
- 修正物理描边与圆角：预览会按原始 `viewBox` 与所选尺寸反向补偿线宽和圆角；复制 SVG 时会把路径和矩形坐标烘焙到目标尺寸并归一化 `viewBox`，因此 MasterGo 不再把线宽或圆角随 24→32/48 的画布缩放二次放大。
- 当前圆角以 SVG 弧线烘焙进可编辑矢量路径，导入 MasterGo 后可继续编辑锚点和控制柄；标准 SVG 不能携带 MasterGo 私有的非破坏性“节点圆角数值”，若要求属性面板继续显示同一圆角值，需要后续通过 MasterGo 插件/API 写入。
- 圆角配置现只处理 `stroke1 / fill1` 外轮廓主层；`stroke2 / fill2` 内部符号、分隔线、孔洞、文字和状态细节保持官方原始几何，网页预览与复制 SVG 共用同一规则。
- 修正 `api / 接口` 的官方混合路径：四个外部括号保留在 `stroke1`，中心点拆入 `stroke2`，因此调整圆角时中心点不再被圆角算法缩没；导入脚本包含同一语义分层覆盖。
- 2048×1086 本地浏览器实测：容器宽 `1200px`、左右各 `424px`；25 枚图标顺序与参考图一致。
- 搜索交互验证：搜索 `robot` 后正确显示 3 枚，清空后恢复 25 枚。
- 页面控制台：无错误。
- 点击复制反馈：通过。
- 「行动」164 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Action` 与对应 `svg/*.svg` 生成，名称、数量、官方顺序、`viewBox`、元素层级和路径顺序均已核对。
- 本地页面实测默认显示 `行动 (164)`，首枚为 `ability-open`，末枚为 `zoom-out`；切换到 `智能 (25)` 再切回行动均正常，浏览器控制台无错误。
- 七个已导入分类的可见图标名称已全部中文化；英文官方源名称仍保留为内部稳定标识和搜索词。页面标题、源文件入口、复制提示、圆角单位和默认颜色文本也已改为中文。
- 「警报」15 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Alert` 与对应 `svg/*.svg` 生成，首枚为 `check-circle`、末枚为 `time`；可见名称均为中文，英文源名称继续作为搜索别名。
- 圆角目标识别会排除与 `fill2 / stroke2` 几何相同的内部路径；因此通知类图标即使把铃舌描边嵌在 `stroke1` 组内，铃舌也不会随外轮廓圆角变化。
- 本地页面实测默认显示 `警报 (15)`，15 枚中文名称与官方顺序一致；英文 `notification` 可检索到「通知 / 添加通知 / 错误通知」，中文 `盾牌` 可检索到「盾牌错误」，切换到 `行动 (164)` 再返回警报正常，浏览器控制台无错误。
- 「箭头」86 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Arrows` 与对应 `svg/*.svg` 生成，首枚为 `arrow-down`、末枚为 `fullscreen`；可见名称全部使用中文，英文源名称继续作为搜索别名。
- 本地页面实测默认显示 `箭头 (86)`，86 枚名称均为唯一中文名称；英文 `chevron-right` 可检索到 6 枚右向折线箭头，中文 `全屏` 可检索到 5 枚全屏变体，切换到 `警报 (15)` 再返回箭头正常，浏览器控制台无错误。
- 用户明确要求跳过「品牌」和「建筑」两个分类；两类未生成本地图标数据，也未标记为已完成。
- 「图表」44 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Charts` 与对应 `svg/*.svg` 生成，首枚为 `activity`、末枚为 `tree-list`；可见名称全部使用中文，英文源名称继续作为搜索别名。
- 图表分类数据校验通过：44 枚名称与官方清单数量和顺序完全一致，名称与中文标签各自无重复，全部保留 `0 0 24 24` 官方 viewBox；英文 `chart-line` 可检索 5 枚折线图，中文 `树形` 可检索 6 枚树形图标。
- 用户输入“下一组”确认「描边 → 图表」验收通过，并开始「描边 → 沟通」。
- 「沟通」22 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Communication` 与对应 `svg/*.svg` 生成，首枚为 `chat`、末枚为 `tips-double`；可见名称全部使用中文，英文源名称继续作为搜索别名。
- 沟通分类数据校验通过：22 枚名称与官方清单数量和顺序完全一致，名称与中文标签各自无重复，全部保留 `0 0 24 24` 官方 viewBox；英文 `chat-bubble` 可检索 4 枚聊天气泡，中文 `问卷` 可检索 2 枚问卷图标。
- 本地页面实测默认显示 `沟通 (22)`，首枚为「聊天」、末枚为「双提示」；图表 → 沟通切换正常。点击已跳过的品牌或建筑会保持沟通分类，并明确提示“已按要求跳过”，不再误报为下一阶段导入。
- 用户输入“继续”确认「描边 → 沟通」验收通过，并开始「描边 → 组件」。
- 「组件」39 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Component` 与对应 `svg/*.svg` 生成，首枚为 `button`、末枚为 `vertical`；可见名称全部使用中文，英文源名称继续作为搜索别名。
- 描边模式的官方 `fill1 / fill2` 白色占位层已按 TDesign 官方网页链路改为动态透明层：网页预览使用 `transparent`，复制 SVG 也会逐层写入 `fill="transparent"`；图层 ID、几何和顺序继续保留，未来真正需要遮挡时改用路径断口、裁剪或蒙版，不依赖白色背景。
- 本地浏览器核验组件分类共找到 49 个 `fill1 / fill2` 层、58 个实际填色节点，计算后的填色全部为透明，白色可见节点为 0；控制台无错误。
- 用户输入“继续下一分类”确认「描边 → 组件」验收通过，并开始「描边 → 设计」。
- 「设计」43 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Design` 与对应 `svg/*.svg` 生成，首枚为 `anticlockwise`、末枚为 `view-column`；可见名称均为唯一中文名称，英文源名称继续作为搜索别名。
- `drag-drop / 拖放` 的官方源文件属于以实心路径表达描边颜色的 `specifiedIcons`；按用户要求，本地不沿用该实心例外，改为 `fill="none"` 的线性中心线结构：重叠画板放入 `stroke1`，鼠标指针放入 `stroke2`，全局圆角只改变外部画板结构。
- 本地浏览器核验线性「拖放」仅包含 `stroke1 / stroke2` 两条路径，两条路径的属性和计算结果均为 `fill="none"`；设计分类仍为 43 枚，页面控制台无错误。
- 用户输入“继续”确认「描边 → 设计」验收通过，并开始「描边 → 开发」。
- 「开发」27 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Development` 与对应 `svg/*.svg` 生成，首枚为 `braces`、末枚为 `terminal-window`；可见名称均为唯一中文名称，英文源名称继续作为搜索别名。
- 修正官方 `braces` 的错误中文关键词“牙套 / 矫正器”，本地搜索词改为“花括号 / 大括号”；`brackets / parentheses` 分别显示为“方括号 / 圆括号”。
- 圆角算法新增固有大圆角保护：源半径达到 `2.5` 的圆形节点、仓库外壳和大转弯不再随全局圆角滑杆重算；小直线折角仍可调，内部 `stroke2 / fill2` 继续完全不参与外部圆角处理。
- 圆角算法定向校验通过：`git-repository` 的书脊大圆角与 `git-merge` 的合并大转弯在圆角值 4 时保持原始曲线，普通直线折角仍生成可编辑圆弧。
- 本地页面实测默认显示 `开发 (27)`；搜索“括号”准确返回“花括号 / 方括号 / 圆括号”，47 个填充节点全部透明、可见白色填充为 0，控制台无错误。
- 用户输入“继续”确认「描边 → 开发」验收通过，并开始「描边 → 设备」。
- 「设备」74 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Device` 与对应 `svg/*.svg` 生成，首枚为 `airplay-wave`、末枚为 `keyboard-1`；数量、官方顺序、名称唯一性和 `0 0 24 24` viewBox 均已校验，可见名称全部使用唯一中文名称，英文源名称继续作为搜索别名。
- 修正设备分类中不准确或含英文的上游关键词：`call-off`、`mobile`、`mode-light`、`rss`、`video-camera`、`watch` 等使用符合图形语义的中文标签和搜索词。
- 本地页面实测默认显示 `设备 (74)`，首枚为「隔空播放」、末枚为「键盘二」；搜索“电话卡”准确返回三枚电话卡图标，71 个填充节点全部透明、可见白色填充为 0，控制台无错误。
- 用户补充内部小点规则：所有点状细节均不得随全局圆角变化。圆角算法现将宽高不超过 `0.25` 个源坐标单位的独立微型子路径视为固定语义细节，即使它与外轮廓共用 `stroke1`，节点、大小和形状也保持不变；定向校验确认“数据”两枚指示点和“手机振动”的底部点在圆角 `0 → 6` 时完全一致，而外部矩形正常圆角化。
- 用户输入“继续”确认修正后的「描边 → 设备」验收通过，并开始「描边 → 文档」。
- 「文档」67 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.Document` 与对应 `svg/*.svg` 生成，首枚为 `abstract`、末枚为 `divider-1`；数量、官方顺序、名称与中文标签唯一性均已校验。除官方 `font-background` 保留原始 `0 0 24 25` viewBox 外，其余 66 枚均为 `0 0 24 24`。
- 文档分类的可见名称全部中文化，并修正 `bulletpoint / functions / space / list-bug` 等不自然或易误解的上游翻译；官方 `summary` 实心路径和 `automatic-numbering` 点状填充由硬编码黑色改为 `currentColor`，可跟随全局颜色。
- 本地页面实测默认显示 `文档 (67)`，首枚为「摘要」、末枚为「分隔线」；搜索“文本框”准确返回中文、英文、日文、韩文四枚文本框图标，32 个遮罩填充节点全部透明、可见白色填充为 0，`summary` 计算颜色与当前主色一致，控制台无错误。
- 用户确认「描边 → 文档」并明确要求跳过「其他」与「表情」，直接进入「文件」；两类均未生成本地图标数据，点击分类会提示“已按要求跳过”并保持当前文件分类。
- 「文件」96 枚图标从 TDesign 官方 `develop` 分支的 `manifest.outline.File` 与对应 `svg/*.svg` 生成，首枚为 `bill`、末枚为 `upload-1`；数量、官方顺序、名称与中文标签唯一性均已校验，全部保留 `0 0 24 24` viewBox。
- 文件分类可见名称全部中文化：格式缩写和产品英文名称改为“逗号分隔文件 / 数据交换文件 / 标记文本文件 / 笔记文件 / 邮件文件 / 便携文档 / 演示文稿 / 纯文本文件 / 文字文档 / 配置文件”等中文语义名称；官方英文源名仍可用于搜索。
- 本地页面实测默认显示 `文件 (96)`，首枚为「账单」、末枚为「上传文件」；搜索 `file-code` 准确返回「代码文件一 / 代码文件二」，可见白色填充为 0，控制台无错误。
- 用户确认「描边 → 文件」，并要求把截图框出的「食品 / 手势 / 字母 / 数学 / 数字 / 天气」全部跳过，将其余分类一次性导入；六类均未生成图标数据，并统一使用“已按要求跳过”提示。
- 本次一次性导入「图片」36 枚、「地图」51 枚、「媒体」60 枚、「系统」47 枚和「用户」44 枚，当前共 238 枚。除下述产品删除项外，五类的官方顺序、源名称、唯一中文标签和 `0 0 24 24` viewBox 均与 TDesign 官方 manifest 对齐。
- 本地浏览器逐类实测：`图片 (36)` 从「调整」到「视觉识别」、`地图 (51)` 从「地图相机」到「提高分辨率」、`媒体 (60)` 从「后退」到「语音波形」、`系统 (47)` 从「添加矩形」到「网页」、`用户 (44)` 从「用户证书」到「验证」；五类可见白色填充均为 0，控制台无错误。
- 按用户截图永久删除媒体分类的 `pause-circle / play / play-circle / stop / stop-circle`（圆形暂停、播放、圆形播放、停止、圆形停止）和系统分类的 `loading`（加载中）；删除项进入导入脚本的源码级排除集合，后续重新生成分类时也不会恢复。
- `menu-application / more / ellipsis`（应用菜单、更多、省略号）被设为固定几何图标：网页预览和复制 SVG 均忽略全局圆角值，始终保留官方原始节点与方形点阵。
- 顶部图标总数改为直接汇总 17 个已导入分类的数组长度，当前实际值为 `940 图标`；原 `2355 图标 | 设计源文件` 静态信息已移除。
- 左侧样式控件、分类容器和分类按钮统一使用侧栏内容区的 `100%` 宽度，不再使用超过可用宽度的 `109px` 固定值，因此描边底块和选中分类底块不会越过右侧分隔线。
- 用户进一步要求移除单独的「描边」状态块；页面已删除该无交互价值的控件和对应 CSS，分类列表不保留原控件的空白占位。
- 文字生成链路升级为参考驱动：先按名称、中文标签和关键词从当前 TDesign 官方图标集中匹配同语义参考，再把参考 SVG 的拓扑、物体关系和状态位置提供给模型；没有合格参考时才使用最简单通用隐喻。
- 新增仓储流转、文件安全、包裹流转三套固定家族母版；家族内 `stroke1` 主体必须复用，只允许 `stroke2` 状态符号变化。模型实测“入库 / 出库”生成结果使用完全相同的仓库主体路径，仅箭头方向不同；“文件加密”复用文件安全母版并通过严格 SVG 校验。
- 修正参考图生成绕过规范上下文的问题：用户图片现在只决定语义拓扑，不再覆盖 `32×32` 画板、Keyline、家族母版、几何居中和内部留白。为“分配 / 派发 / 调拨 / 调配”新增分配流转固定母版，保留参考图的圆圈与双向箭头关系；外圈固定为圆形 `28×28` Keyline（`x/y=2..30`），内部箭头组合固定居中于 `(16,16)`，并限制为不超过 `10×12`。
- 生成结果校验已支持家族几何约束：会拒绝主体尺寸不符、内部状态图形偏心或过大的 SVG。浏览器实测新版“分配”最终路径外圈为 `28×28`，内部图形边界为 `9×11` 且中心为 `(16,16)`；`npm run build` 与 `git diff --check` 通过，仅保留既有包体积提示。
- 文字生成参考优先级调整为“Iconfont 同名收藏最高 → Iconfont 模糊收藏第一名 → 项目内 TDesign / 固定家族 → 其他批准图标库 → 通用隐喻”。`POST /api/generate-icon` 会在无用户参考图时由服务端使用原始语义查询 Iconfont `sortType=collections` 的前 20 条结果，先选名称完全一致的第一枚，没有同名结果时才退回模糊第一名；只抽取安全路径结构写入模型上下文，并返回 Iconfont 名称、ID 与匹配类型用于来源追溯。查询限时 5 秒、缓存 30 分钟，失败不阻断生成。
- “打包 / 装箱 / 入箱 / 拆箱 / 开箱 / 出箱”继续使用包裹流转固定家族；“发货 / 寄件 / 寄出 / 派送”改为由 Iconfont 同名收藏优先结果决定主体隐喻，同时排除 `export / import / jump / share / forward` 等窗口导出或转发类 TDesign 候选，避免把物流动作误画成分享或页面跳转。
- 根据“出库”箭头过大和“不合格处理”叉号贴边两类问题，将规范升级为 `TDESIGN-V2-32-2026.10`：状态符号必须先按完整外包框在主体有效内腔中居中，任一方向默认不超过主体对应尺寸的 `50%`；主辅层安全距离改为对全部线段、端点和曲线计算二维中心线最短距离，低于 `3.5px` 的新生成结果直接拒绝。仓储单向箭头固定不超过 `7×11.5`、水平中心 `x=16`；质量异常叉号固定为 `4×4`、中心 `(9.5,19.5)`。历史 localStorage 记录继续保留，只有新生成结果执行新增几何门禁。
- 修正本地文字生成仍代理旧线上 API 的问题：Vite 开发服务器现在直接在 Node 端加载仓库内 `api/generate-icon.ts`，显式从 `.env.local` 注入服务端 `OPENAI_*` 配置，因此未部署的 Iconfont 收藏优先逻辑可以在 `127.0.0.1:5173` 实测，密钥不会进入客户端构建。静态 `vite preview` 不承载本地生成接口。
- 本地实测“发货”最初的 Iconfont 模糊收藏第一名为“待发货”`#91807`，会放大语义偏差；改为同名优先后命中“发货”`#11239023`。该参考的拓扑为正面矩形包裹、顶部封口线和中央 V 形封签，并非立方箱加小箭头。现已将其重绘为水平 `26×22` 的 TDesign v2 固定母版，全部结构保留在 `stroke1`，不再依赖上游模型可用性，也禁止退化成立方箱、分享或导出图形。
- 浏览器已实测新版“发货”可由固定母版即时生成，来源显示为“固定母版 · Iconfont 发货母版 #11239023”，生成过程不请求模型、无模型 token 消耗；最新 `git diff --check` 与 `npm run build` 均通过，仅有既有包体积提示。
- 根据“文件加密”锁体靠近文件底边的问题，将文件安全家族改为确定性母版：文件主体固定为垂直 `22×26`（`x=5..27 / y=3..29`），锁整体固定为 `10×9.5`（`x=11..21 / y=15.5..25`），底边中心线与文件底边保持 `4px`，默认 `2px` 描边下保留约 `2px` 可见空隙；加密与解密只切换闭锁或开锁锁梁，不再由模型自由决定锁的位置。浏览器已实测新版“文件加密”由固定母版即时生成并通过几何校验，来源显示为“固定母版 · 文件安全家族”。
- “审核”实测命中 Iconfont 同名收藏优先结果 `#3875045`（搜索总排序第 3、同名结果第 1），其核心拓扑是竖向审核文档、审核行和右下前景放大镜；模型曾错误简化成“方框 + 对勾”。现已新增确定性审核母版，锁定原参考的核心物件、相对位置和前后关系，并禁止用对勾、复选框、印章等更简单符号替代。首次母版错误地把前景重叠实现成了描边相交，现已改为在文档右边和底边建立明确断口，放大镜与所有可见文档线条的中心线最短距离恢复为至少 `3.5px`。规范同时明确：外部参考的核心物件与对象关系是结构真值，但遮挡关系必须用路径断口表达，不能让线条直接叠压。浏览器已实测断口版通过几何门禁并成功生成。
- 根据“订单”参考图新增确定性订单夹板母版：主体按垂直 `22×26` Keyline 固定在 `x=5..27 / y=3..29`，不再使用导致外形偏宽的方形 `24×24`；主体上边在顶部标签左右两侧明确断开，隐藏边不再穿过前景标签；主体与标签均以尖角 `stroke1` 路径保存，参考图圆角不进入母版，网页预览、复制 SVG 和导出 SVG 统一由当前圆角配置处理。通用参考图提示词同步新增“前景遮挡必须中断背景路径”和“参考图圆角不得烘焙”两条强制规则。
- 修复参考图预处理裁掉分离笔画的问题：从最大连通笔画出发，合并相邻且外接框重叠或接近的图标组件后再裁剪，仍排除下方独立文字。高尔夫旗参考图的旗杆与圆环虽未像素相连，现会一起进入预览与模型输入；回归测试同时覆盖分离旗面与图注。
- 修复 Iconfont 导出后放大可见锯齿的问题：原导出链路先将中心线 SVG 栅格化到 256×256，再按像素边界拼接直线轮廓；现在直接对矢量路径扩展描边并求并集，保留曲线和尖角。浏览器实际导出的“搜索用户”SVG 含 Bézier 曲线、单条非零填充路径、无 `stroke`；回归检查覆盖 940 枚导入图标。
- 图标卡片下载入口新增“批量下载 / 下载”选项。批量模式可跨分类勾选，底部固定栏展示已选图标，可逐枚移除、清空或退出；下载时复用单枚 Iconfont 矢量导出链路并打包为 ZIP。ZIP 内容回归校验覆盖不同分类的 SVG 文件及空选择处理。
- 搜索框现在从全部已导入分类和“我的生成”中检索名称、中文标签与关键词，结果卡片标出所属分类；跨分类搜索结果中的复制、下载和批量勾选保留各自真实分类。点击侧栏分类会清空搜索并回到该分类列表。本地浏览器用“搜索”验证返回 12 枚、覆盖智能/行动/设备/文件/图片/地图/系统/用户等分类，跨分类批量勾选与分类切换正常。
- 修复模型省略路径描边属性时直接报错的问题：校验器会把 `<svg>`、`<g>` 上完全符合合同的固定描边属性，或缺省的固定属性，安全下沉并显式写入每条 `<path>`；模型明确输出非透明填充、非 `currentColor` 描边、错误线宽、圆头或非 miter 连接时仍拒绝，不对异风格结果做猜测性修复。
- 修复所有 `stroke2` 被机械当成状态符号的问题：生成上下文新增 `core-detail / state-symbol` 语义角色，默认把参考图中的内部结构视为核心语义细节；只有固定家族明确标记的附加状态符号才执行默认 `50%` 尺寸门禁。眼睛的虹膜/瞳孔、云上传/下载箭头等核心结构不再因超过主体半宽或半高而被误拒绝，固定家族的明确尺寸上限仍继续执行。

## 下一步

用户已确认「面性 / 智能」21 枚、「面性 / 行动」133 枚和修正后的「面性 / 警报」15 枚。按工具现有分类顺序，第四批「面性 / 箭头」从腾讯官方 `manifest.filled.Arrows` 导入 22 枚，全部有现有描边同名项，没有额外补造；保留官方 `0 0 24 24` 画板与独立面性路径。当前面性总数为 191 枚。

警报分类中，关闭八边形、删除时间、错误三角形、三枚通知、盾牌错误与无结果共 8 枚的可调外角已逐路径标记，并设置随圆角 `0–6` 渐进变化的局部上限；7 枚圆形主体及各图标的内部符号、孔洞、铃舌和固有曲线保持原状。页面比较 `0/3/6` 时，8 枚仅指定外路径变化；复制「关闭八边形」SVG 为 `32×32`、包含圆角弧线且无内部标记，Iconfont SVG 下载成功。

用户复核指出「错误三角形、盾牌错误、无结果」在实际卡片尺寸下仍像没有变化：三者虽然通过“路径是否变化”的检查，但原来的 `1.5` 源单位上限只产生约 `2px` 的最大可见圆角。现将三者的局部上限调到 `4.5` 源单位，在 `32px` 输出时最大约为 `6px`，并新增中档与最大档的实际圆弧半径检查。`48px` 页面预览确认三角形三角、盾牌顶部三角和盒子外角有明显变化，内部感叹号与盒内孔洞保持固定。

箭头分类的 14 枚圆形外壳及其内部箭头固定为官方几何；6 枚矩形图标与 2 枚独立箭头主体的外轮廓可随圆角 `0/3/6` 逐档调整。局部上限保护箭头尖和凹角；页面在 `32px` 与 `48px` 下比较外形，圆形图标路径不变，其余 8 枚仅外轮廓变化。`npm run test:filled-corners`、`npm run test:iconfont-export`（1131 枚）、`npm run build` 与 `git diff --check` 已通过。

第五批「面性 / 图表」包含 31 枚官方图标，修正活动趋势、绘图工具图表和仪表板折线图后，共 22 枚的外轮廓支持圆角。

第六批「面性 / 沟通」已导入 22 枚腾讯官方 `manifest.filled.Communication` 图标，均有现有描边同名项，保留官方顺序和 `0 0 24 24` 画板。19 枚开放指定外角，内部符号与固有曲线保留。

第七批「面性 / 组件」已导入 35 枚腾讯官方 `manifest.filled.Component` 图标，均有描边同名项，保留官方顺序与画板。32 枚开放指定外角，步骤条和开关保留固有曲线。卡片的中间主体和两侧外框随滑杆变化，两侧镂空保留。

第八批「面性 / 设计」已导入 31 枚腾讯官方 `manifest.filled.Design` 图标，均有描边同名项，保留官方顺序与 `0 0 24 24` 画板。28 枚开放指定外角；对比度、聚焦与调色板一保留原始曲线。

第九批「面性 / 开发」已导入 19 枚腾讯官方 `manifest.filled.Development` 图标，均有描边同名项，保留官方顺序与 `0 0 24 24` 画板。8 枚开放指定外角，终端窗口的顶部与主体分别控制圆角。

第十批「面性 / 设备」已导入 62 枚腾讯官方 `manifest.filled.Device` 图标，均有描边同名项，保留官方顺序和源画板。47 枚开放指定外角，镜头、按键、指示点和无线信号弧线等细节保留。电池、低电量与电池充电使用同一组外壳和触点圆角半径。

第十一批「面性 / 文档」已导入 27 枚腾讯官方 `manifest.filled.Document` 图标，均有描边同名项，保留官方顺序和源画板。25 枚开放指定外角，文字、孔洞和文档状态标记保留原有几何。

第十二批「面性 / 文件」已导入 88 枚腾讯官方 `manifest.filled.File` 图标，均有描边同名项，保留官方顺序和源画板。86 枚开放指定外角，文件格式标记、孔洞和附加状态符号保留原形，两个音符保留官方几何。面性合计 506 枚。下一组为「图片」。
