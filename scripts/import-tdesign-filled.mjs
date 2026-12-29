import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const [sourceRoot, groupName, outlineFile, outputFile, exportName] = process.argv.slice(2);
if (!sourceRoot || !groupName || !outlineFile || !outputFile || !exportName) {
  throw new Error('Usage: node scripts/import-tdesign-filled.mjs SOURCE_ROOT MANIFEST_GROUP OUTLINE_TS OUTPUT_TS EXPORT_NAME');
}

const manifestSource = readFileSync(`${sourceRoot}/packages/view/src/manifest.js`, 'utf8');
const { manifest } = await import(`data:text/javascript;charset=utf-8,${encodeURIComponent(manifestSource)}`);
const upstreamIcons = manifest.filled[groupName]?.icons;
if (!upstreamIcons?.length) throw new Error(`No upstream filled icons for ${groupName}`);

const compiled = ts.transpileModule(readFileSync(outlineFile, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
}).outputText;
const sandbox = { exports: {} };
runInNewContext(compiled, sandbox);
const outlineIcons = Object.values(sandbox.exports).flat();
const outlineByName = new Map(outlineIcons.map((icon) => [icon.name, icon]));

// Only reviewed exterior contours are editable. Interior marks, holes,
// semantic curves and small standalone details retain the upstream geometry.
const smartAdjustablePathIndexes = {
  'ai-1-filled': [1],
  'ai-article-filled': [0],
  'ai-book-open-filled': [0],
  'ai-chart-bar-filled': [0],
  'ai-edit-1-filled': [1],
  'ai-edit-filled': [0],
  'ai-image-filled': [1],
  'ai-layout-filled': [0, 1, 2],
  'ai-terminal-1-filled': [0, 1],
  'ai-terminal-filled': [0],
  'ai-tool-filled': [0, 1, 2],
  'ai-video-filled': [0],
  'robot-1-filled': [0, 1],
  'robot-2-filled': [2],
  'robot-filled': [0]
};
const actionAdjustablePathIndexes = {
  'analytics-filled': [0],
  'article-filled': [0],
  'assignment-checked-filled': [0],
  'assignment-code-filled': [0],
  'assignment-error-filled': [0],
  'assignment-filled': [0],
  'assignment-user-filled': [0],
  'bookmark-add-filled': [1],
  'bookmark-checked-filled': [1],
  'bookmark-double-filled': [0, 1],
  'bookmark-filled': [0],
  'bookmark-minus-filled': [0],
  'bug-report-filled': [0],
  'calendar-1-filled': [0, 1],
  'calendar-2-filled': [0, 1],
  'calendar-3-filled': [0],
  'calendar-edit-filled': [0, 1],
  'calendar-event-filled': [0, 1],
  'cardmembership-filled': [0, 1],
  'cart-add-filled': [0],
  'chart-filled': [0],
  'close-rectangle-filled': [0],
  'creditcard-add-filled': [0, 1],
  'creditcard-filled': [0, 1],
  'dashboard-1-filled': [0],
  'delete-1-filled': [1],
  'delete-filled': [1],
  'fact-check-filled': [0],
  'file-attachment-filled': [0],
  'file-restore-filled': [0],
  'flip-to-front-filled': [1],
  'grid-add-filled': [0, 1, 2],
  'grid-view-filled': [0],
  'heart-filled': [0],
  'help-rectangle-filled': [0],
  'home-filled': [0],
  'https-filled': [0],
  'install-desktop-filled': [0],
  'install-mobile-filled': [0],
  'lock-checked-filled': [1],
  'lock-off-filled': [0],
  'lock-on-filled': [0],
  'lock-time-filled': [0],
  'mobile-blocked-filled': [0],
  'mobile-list-filled': [0],
  'mobile-shortcut-filled': [0],
  'mode-embedding-filled': [0],
  'module-filled': [0, 1, 2],
  'outbox-filled': [0],
  'page-included-filled': [0],
  'print-filled': [0, 1, 2],
  'secured-filled': [0],
  'send-1-filled': [0],
  'send-cancel-filled': [0],
  'send-filled': [0],
  'server-filled': [0, 1],
  'setting-1-filled': [0],
  'setting-filled': [0],
  'shop-filled': [0],
  'star-1-filled': [0],
  'star-filled': [0],
  'sticky-note-filled': [0],
  'terminal-rectangle-1-filled': [0, 1],
  'theaters-filled': [0],
  'view-agenda-filled': [0],
  'wallet-filled': [0],
  'work-filled': [0],
  'work-history-filled': [0],
  'work-off-filled': [1]
};
const alertAdjustablePathIndexes = {
  'close-octagon-filled': [0],
  'delete-time-filled': [1],
  'error-triangle-filled': [0],
  'notification-add-filled': [0],
  'notification-error-filled': [0],
  'notification-filled': [1],
  'shield-error-filled': [0],
  'no-result-filled': [2]
};
const arrowAdjustablePathIndexes = {
  'arrow-down-rectangle-filled': [0],
  'arrow-triangle-down-filled': [0],
  'arrow-triangle-up-filled': [0],
  'backtop-rectangle-filled': [0],
  'chevron-down-rectangle-filled': [0],
  'chevron-left-rectangle-filled': [0],
  'chevron-right-rectangle-filled': [0],
  'chevron-up-rectangle-filled': [0]
};
const chartAdjustablePathIndexes = {
  'activity-filled': [0, 1],
  'chart-3d-filled': [0, 1, 2],
  'chart-area-filled': [0],
  'chart-area-multi-filled': [0, 1, 2],
  'chart-bar-filled': [0],
  'chart-bubble-filled': [0],
  'chart-column-filled': [0],
  'chart-combo-filled': [0],
  'chart-draw-io-filled': [0],
  'chart-line-board-filled': [0],
  'chart-radar-filled': [0, 1, 2, 3, 4],
  'chart-stacked-filled': [0, 1, 2],
  'sequence-filled': [0],
  'table-add-filled': [0],
  'table-filled': [0],
  'table-split-filled': [0],
  'tree-catalog-filled': [1, 2],
  'tree-square-dot-filled': [0],
  'tree-square-dot-vertical-filled': [0],
  'view-gantt-filled': [0],
  'view-image-filled': [0],
  'view-organization-filled': [0]
};
const communicationAdjustablePathIndexes = {
  'chat-add-filled': [1],
  'chat-bubble-filled': [0],
  'chat-bubble-history-filled': [0],
  'chat-bubble-locked-filled': [1],
  'chat-bubble-smile-filled': [0],
  'chat-checked-filled': [0],
  'chat-clear-filled': [0],
  'chat-double-filled': [0],
  'chat-error-filled': [0],
  'chat-filled': [0],
  'chat-heart-filled': [0],
  'chat-message-filled': [0],
  'chat-off-filled': [0, 1],
  'chat-poll-filled': [0],
  'chat-setting-filled': [0],
  'questionnaire-double-filled': [0, 1],
  'questionnaire-filled': [0],
  'tips-double-filled': [0],
  'tips-filled': [0]
};
const componentAdjustablePathIndexes = {
  'button-filled': [0],
  'calendar-filled': [0, 1],
  'card-filled': [0],
  'chat-bubble-error-filled': [0],
  'column-layout-filled': [0, 1],
  'component-breadcrumb-filled': [0],
  'component-checkbox-filled': [0, 1],
  'component-divider-horizontal-filled': [0],
  'component-divider-vertical-filled': [0],
  'component-dropdown-filled': [0],
  'component-grid-filled': [0],
  'component-input-filled': [0],
  'component-layout-filled': [0, 1, 2],
  'component-space-filled': [0, 1],
  'component-stickytool-filled': [0],
  'expand-down-filled': [0, 1],
  'expand-up-filled': [0, 1],
  'form-filled': [0, 1],
  'horizontal-filled': [0],
  'icon-filled': [0],
  'image-carousel-filled': [4],
  'menu-filled': [0, 1],
  'page-head-filled': [0],
  'page-tab-filled': [0, 1],
  'scroll-bar-filled': [0],
  'slideshow-filled': [0],
  'tab-filled': [0],
  'table-2-filled': [0, 1, 2, 3, 4, 5],
  'tag-filled': [0],
  'tag-state-filled': [3],
  'typography-filled': [0],
  'vertical-filled': [0]
};
const designAdjustablePathIndexes = {
  'anticlockwise-filled': [0],
  'brush-filled': [0, 1],
  'clear-formatting-1-filled': [0],
  'collage-filled': [0, 1, 2],
  'draft-filled': [2],
  'edit-1-filled': [0, 1],
  'edit-2-filled': [0, 1],
  'fill-color-filled': [0],
  'frame-1-filled': [0, 1, 2],
  'ink-filled': [0, 1],
  'layers-filled': [0],
  'layout-filled': [0],
  'measurement-2-filled': [0],
  'mirror-filled': [0],
  'mosaic-filled': [0],
  'pen-ball-filled': [0],
  'pen-brush-filled': [0, 1],
  'pen-filled': [0],
  'pen-fluorescence-filled': [0],
  'pen-mark-filled': [0],
  'pen-quill-filled': [0],
  'placeholder-filled': [0],
  'root-list-filled': [0],
  'sip-filled': [0],
  'slice-filled': [0],
  'table-1-filled': [0],
  'textbox-filled': [0],
  'transform-1-filled': [0]
};
const developmentAdjustablePathIndexes = {
  'bug-filled': [1, 2],
  'cursor-filled': [0],
  'flowchart-filled': [0],
  'git-repository-commits-filled': [0],
  'git-repository-filled': [0],
  'git-repository-private-filled': [0],
  'terminal-rectangle-filled': [0],
  'terminal-window-filled': [0, 1]
};
const deviceAdjustablePathIndexes = {
  'airplay-wave-filled': [0],
  'audio-filled': [1],
  'automation-filled': [0, 2],
  'battery-add-filled': [0],
  'battery-charging-filled': [1, 2, 3],
  'battery-filled': [0],
  'battery-low-filled': [0, 1],
  'camera-filled': [1],
  'camera-off-filled': [0, 1],
  'cast-filled': [0],
  'cpu-filled': [1],
  'data-checked-filled': [0, 1],
  'data-error-filled': [0, 1],
  'data-filled': [0, 1],
  'data-search-filled': [0, 1],
  'desktop-1-filled': [0, 1],
  'desktop-filled': [0],
  'device-filled': [0, 2],
  'flashlight-filled': [0, 1],
  'gamepad-filled': [0],
  'gps-filled': [0],
  'hard-drive-filled': [0],
  'hotspot-wave-filled': [1],
  'install-filled': [1],
  'keyboard-filled': [0],
  'laptop-filled': [0],
  'mobile-filled': [0],
  'mobile-vibrate-filled': [0],
  'mode-preview-filled': [1],
  'mouse-filled': [0, 1, 2],
  'phone-locked-filled': [0],
  'phone-search-filled': [0],
  'tablet-filled': [0],
  'remote-wave-filled': [0],
  'router-wave-filled': [0],
  'save-filled': [1],
  'sd-card-filled': [0],
  'sim-card-1-filled': [0],
  'sim-card-2-filled': [0],
  'sim-card-filled': [0],
  'tv-1-filled': [0],
  'tv-2-filled': [0],
  'tv-filled': [0],
  'uninstall-filled': [1],
  'usb-filled': [0],
  'video-camera-filled': [0],
  'widget-filled': [0]
};
const documentAdjustablePathIndexes = {
  'abstract-filled': [0],
  'chat-bubble-1-filled': [0],
  'chat-bubble-add-filled': [0],
  'chinese-rectangle-filled': [0],
  'clear-filled': [0, 1],
  'clear-formatting-filled': [0],
  'document-location-filled': [0],
  'document-popular-filled': [0],
  'document-update-filled': [1],
  'english-rectangle-filled': [0],
  'file-edit-filled': [0, 1],
  'filter-1-filled': [0],
  'font-background-filled': [1],
  'format-painter-filled': [0],
  'frame-filled': [0, 1, 2, 3],
  'highlighted-block-filled': [2],
  'japanese-rectangle-filled': [0],
  'korean-rectangle-filled': [0],
  'member-filled': [1, 2],
  'merge-cells-filled': [0],
  'mode-text-filled': [1],
  'quote-filled': [0],
  'seal-filled': [1],
  'share-1-filled': [0],
  'text-drawing-filled': [0, 1]
};
const fileAdjustablePathIndexes = {
  'bill-filled': [0], 'book-open-filled': [0], 'book-unknown-filled': [0],
  'catalog-filled': [0], 'certificate-filled': [0], 'collection-filled': [0],
  'copy-filled': [0], 'coupon-filled': [0], 'course-filled': [0],
  'discount-filled': [1], 'discount-list-filled': [0],
  'file-1-filled': [0], 'file-add-1-filled': [0], 'file-add-filled': [0],
  'file-blocked-filled': [0], 'file-code-1-filled': [0], 'file-code-filled': [0],
  'file-copy-filled': [0, 1], 'file-csv-filled': [0], 'file-download-filled': [0],
  'file-excel-filled': [0], 'file-export-filled': [0], 'file-filled': [0],
  'file-icon-filled': [1], 'file-image-filled': [0], 'file-import-filled': [0],
  'file-json-filled': [1], 'file-locked-filled': [0], 'file-markdown-filled': [0],
  'file-minus-filled': [0], 'file-music-filled': [0], 'file-onenote-filled': [0],
  'file-outlook-filled': [1], 'file-paste-filled': [1], 'file-pdf-filled': [2],
  'file-powerpoint-filled': [1], 'file-safety-filled': [0], 'file-search-filled': [0],
  'file-setting-filled': [0], 'file-teams-filled': [0], 'file-transmit-double-filled': [1],
  'file-transmit-filled': [0], 'file-txt-filled': [0], 'file-unknown-filled': [0],
  'file-unlocked-filled': [0], 'file-word-filled': [0], 'file-yaml-filled': [1],
  'file-zip-filled': [0],
  'folder-1-filled': [0, 1], 'folder-add-1-filled': [0], 'folder-add-filled': [0],
  'folder-blocked-filled': [0], 'folder-details-filled': [0], 'folder-export-filled': [0],
  'folder-filled': [0], 'folder-import-filled': [0], 'folder-locked-filled': [0],
  'folder-minus-filled': [0], 'folder-move-filled': [0], 'folder-off-filled': [0, 1],
  'folder-open-1-filled': [0], 'folder-open-filled': [0], 'folder-search-filled': [0],
  'folder-setting-filled': [0], 'folder-shared-filled': [0], 'folder-unlocked-filled': [0],
  'folder-zip-filled': [0],
  'hd-filled': [1], 'media-library-filled': [0, 1, 2], 'paste-filled': [0],
  'rename-filled': [0], 'screen-4k-filled': [0], 'subtitle-filled': [0],
  'task-1-filled': [0, 1], 'task-add-filled': [0, 1], 'task-checked-filled': [0, 1],
  'task-double-filled': [0, 1], 'task-error-filled': [0, 1], 'task-filled': [0, 1],
  'task-location-filled': [0, 1], 'task-marked-filled': [0, 1], 'task-setting-filled': [0, 1],
  'task-time-filled': [0, 1], 'task-visible-filled': [0, 1],
  'template-filled': [0, 1, 2], 'ticket-filled': [0]
};
const adjustablePathIndexes = groupName === 'AI'
  ? smartAdjustablePathIndexes
  : groupName === 'Action' ? actionAdjustablePathIndexes
    : groupName === 'Alert' ? alertAdjustablePathIndexes
      : groupName === 'Arrows' ? arrowAdjustablePathIndexes
        : groupName === 'Charts' ? chartAdjustablePathIndexes
          : groupName === 'Communication' ? communicationAdjustablePathIndexes
            : groupName === 'Component' ? componentAdjustablePathIndexes
              : groupName === 'Design' ? designAdjustablePathIndexes
                : groupName === 'Development' ? developmentAdjustablePathIndexes
                  : groupName === 'Device' ? deviceAdjustablePathIndexes
                    : groupName === 'Document' ? documentAdjustablePathIndexes
                      : groupName === 'File' ? fileAdjustablePathIndexes : {};
// Some official paths contain multiple closed contours. Select the body rather
// than the decorative star or an interior hole when applying exterior corners.
const adjustableSubpathIndexes = {
  'collection-filled': { 0: [0, 1, 2] },
  'copy-filled': { 0: [0, 1] },
  'folder-open-filled': { 0: [0, 1] },
  'paste-filled': { 0: [2] },
  'rename-filled': { 0: [1, 2] },
  'document-location-filled': { 0: [1] },
  'document-popular-filled': { 0: [1] },
  'filter-1-filled': { 0: [1] },
  'quote-filled': { 0: [0, 1] },
  'battery-filled': { 0: [0, 1] },
  'ai-edit-filled': { 0: [1] },
  'calendar-3-filled': { 0: [0, 3] },
  'dashboard-1-filled': { 0: [0, 1, 2, 3] },
  'grid-view-filled': { 0: [0, 1, 2, 3] },
  'view-agenda-filled': { 0: [0, 1] },
  'chart-area-filled': { 0: [0, 1] },
  'chart-line-board-filled': { 0: [0, 1] },
  'sequence-filled': { 0: [0, 1] },
  'chat-double-filled': { 0: [0, 1] },
  'tips-double-filled': { 0: [0, 1] },
  'component-divider-horizontal-filled': { 0: [1, 2] },
  'component-divider-vertical-filled': { 0: [0, 2] },
  'component-dropdown-filled': { 0: [0, 1] },
  'component-grid-filled': { 0: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
  'component-stickytool-filled': { 0: [0, 1] },
  'horizontal-filled': { 0: [0, 1] },
  'page-head-filled': { 0: [0, 1] },
  'scroll-bar-filled': { 0: [1] },
  'slideshow-filled': { 0: [0, 1, 2] },
  'tab-filled': { 0: [1, 2, 3] },
  'vertical-filled': { 0: [0, 1] },
  'anticlockwise-filled': { 0: [1] },
  'layers-filled': { 0: [0, 1, 2] },
  'layout-filled': { 0: [0, 1, 2] },
  'measurement-2-filled': { 0: [1] },
  'mirror-filled': { 0: [1, 2] },
  'pen-ball-filled': { 0: [0, 1] },
  'placeholder-filled': { 0: [0, 1, 2, 3] },
  'table-1-filled': { 0: [0, 1, 2, 3] },
  'slice-filled': { 0: [1] },
  'gps-filled': { 0: [3] },
  'remote-wave-filled': { 0: [2] },
  'router-wave-filled': { 0: [2] }
};
const smallCornerIcons = new Set([
  'ai-chart-bar-filled', 'ai-layout-filled', 'ai-tool-filled',
  'dashboard-1-filled', 'grid-add-filled', 'grid-view-filled', 'module-filled',
  'print-filled', 'secured-filled', 'server-filled', 'setting-filled',
  'shop-filled', 'sticky-note-filled', 'view-agenda-filled'
]);
const pathCornerPoints = {
  'bill-filled': { 0: '2,2 22,2' },
  'book-open-filled': { 0: '1,2 1,21 23,2 23,21' },
  'book-unknown-filled': { 0: '1,2 1,21 23,2 23,21' },
  'coupon-filled': { 0: '3,21.0001 21,21.0001' },
  'folder-off-filled': { 0: '23,5 23,21', 1: '1,2.5' },
  'ticket-filled': { 0: '1,4 23,4 23,20 1,20' },
  'abstract-filled': { 0: '2,2 22,2 2,15 22,15' },
  'chat-bubble-1-filled': { 0: '1.30049,23' },
  'chat-bubble-add-filled': { 0: '1.30049,23' },
  'document-location-filled': { 0: '1.875,0.899414 20.875,0.899414 1.875,21.8994' },
  'document-popular-filled': { 0: '1.5,0.999023 20.5,0.999023 1.5,21.999' },
  'document-update-filled': { 1: '2.5,1.5 21.5,1.5 2.5,22.5' },
  'seal-filled': { 1: '22,19.5 2,19.5' },
  'battery-charging-filled': { 1: '0,5 0,19', 2: '21,5 21,19' },
  'airplay-wave-filled': { 0: '23.0001,3 1,3 1.00112,20 23.0001,20' },
  'camera-off-filled': { 0: '1,5 1,21', 1: '23,5 16.118,2' },
  'cast-filled': { 0: '1,3 23,3 23,21' },
  'cpu-filled': { 1: '3,3 21,3 21,21 3,21' },
  'desktop-filled': { 0: '1,3 23,3 1,18 23,18' },
  'phone-locked-filled': { 0: '20,1 4,1 4,23' },
  'phone-search-filled': { 0: '20,1 4,1 4,23' },
  'tv-1-filled': { 0: '0,3 24,3 0,18 24,18' },
  'tv-filled': { 0: '1,2 23.0001,2 23.0001,19 1.00112,19' },
  'video-camera-filled': { 0: '0.226318,4 17.2263,4 17.2263,20 0.226318,20' },
  'bug-filled': { 1: '11,8', 2: '13,8' },
  'flowchart-filled': { 0: '2,2 9,2 2,22 9,22' },
  'git-repository-commits-filled': { 0: '21,1 21,23' },
  'git-repository-filled': { 0: '21,1 21,23' },
  'git-repository-private-filled': { 0: '3,23 21,23' },
  'pen-filled': { 0: '14.7691,1.34131 4.23994,9.72116 14.2774,19.7565' },
  'pen-quill-filled': { 0: '23.3014,8.11756 12.1624,19.2122 4.58572,11.6948 15.6715,0.563965' },
  'slice-filled': { 0: '0.0859375,21.5 14,16.4141' },
  'card-filled': { 0: '6,3 18,3 22,5 22,19 18,21 6,21 2,19 2,5' },
  'activity-filled': { 0: '2,2 22,2 22,11 2,11', 1: '2,13 2,22 22,22 22,13' },
  'chart-draw-io-filled': { 0: '14,8 22,8 22,14 14,14 14,16 22,16 22,22 14,22' },
  'chat-add-filled': { 1: '22.5,18 1.5,22.7038 1.5,2' },
  'chat-bubble-filled': { 0: '1.30049,23' },
  'chat-bubble-history-filled': { 0: '1.30049,23' },
  'chat-bubble-locked-filled': { 1: '1.30049,23' },
  'chat-bubble-smile-filled': { 0: '1.30049,23' },
  'chat-off-filled': { 0: '22.5,2', 1: '1.5,22.7038 6.87574,18' },
  'chat-setting-filled': { 0: '1.5,2 22.5,2 1.5,22.7038' },
  'calendar-filled': { 0: '2,4 2,9 22,9 22,4' },
  'chat-bubble-error-filled': { 0: '1.30049,23' }
};
const pathSubpathCornerMaxima = {
  'collection-filled': { 0: '0.8,0.8,3.5' },
  'copy-filled': { 0: '0.8,3.5' },
  'folder-open-filled': { 0: '0.8,2.25' },
  'rename-filled': { 0: '0,2.25,1.8' },
  'battery-filled': { 0: '2.5,0.8' },
  'chart-line-board-filled': { 0: '0.9,4.5' },
  'chat-double-filled': { 0: '2.25,0.8' },
  'tips-double-filled': { 0: '2.25,0.8' },
  'component-dropdown-filled': { 0: '2.25,0.8' },
  'component-stickytool-filled': { 0: '2.25,0.8' },
  'page-head-filled': { 0: '0.8,2.25' },
  'slideshow-filled': { 0: '2.25,0.6,0.6' }
};
const fineCornerIcons = new Set([
  'send-1-filled', 'send-cancel-filled', 'send-filled',
  'setting-1-filled', 'star-1-filled', 'star-filled'
]);
const progressiveCornerIcons = new Set([
  'bookmark-add-filled', 'bookmark-checked-filled',
  'bookmark-double-filled', 'bookmark-filled',
  'bookmark-minus-filled', 'bug-report-filled',
  'calendar-1-filled', 'calendar-2-filled', 'calendar-3-filled',
  'calendar-edit-filled', 'calendar-event-filled', 'cart-add-filled',
  'heart-filled', 'home-filled', 'https-filled',
  'secured-filled', 'send-1-filled', 'send-cancel-filled', 'send-filled',
  'setting-1-filled', 'setting-filled', 'shop-filled', 'star-1-filled',
  'star-filled', 'sticky-note-filled',
  'close-octagon-filled', 'delete-time-filled', 'error-triangle-filled',
  'notification-add-filled', 'notification-error-filled', 'notification-filled',
  'shield-error-filled', 'no-result-filled',
  ...Object.keys(arrowAdjustablePathIndexes),
  ...Object.keys(chartAdjustablePathIndexes),
  ...Object.keys(communicationAdjustablePathIndexes),
  ...Object.keys(componentAdjustablePathIndexes),
  ...Object.keys(designAdjustablePathIndexes),
  ...Object.keys(developmentAdjustablePathIndexes),
  ...Object.keys(deviceAdjustablePathIndexes),
  ...Object.keys(documentAdjustablePathIndexes),
  ...Object.keys(fileAdjustablePathIndexes)
]);
const pathCornerMaxRadius = {
  'bookmark-double-filled': { 0: 1.5 },
  'calendar-1-filled': { 1: 4.5 },
  'calendar-2-filled': { 1: 4.5 },
  'calendar-edit-filled': { 1: 4.5 },
  'calendar-event-filled': { 1: 4.5 },
  'close-octagon-filled': { 0: 1.5 },
  'delete-time-filled': { 1: 1.5 },
  'error-triangle-filled': { 0: 4.5 },
  'notification-add-filled': { 0: 1.5 },
  'notification-error-filled': { 0: 1.5 },
  'notification-filled': { 1: 1.5 },
  'shield-error-filled': { 0: 4.5 },
  'no-result-filled': { 2: 4.5 },
  'arrow-triangle-down-filled': { 0: 3 },
  'arrow-triangle-up-filled': { 0: 3 },
  'arrow-down-rectangle-filled': { 0: 4.5 },
  'backtop-rectangle-filled': { 0: 4.5 },
  'chevron-down-rectangle-filled': { 0: 4.5 },
  'chevron-left-rectangle-filled': { 0: 4.5 },
  'chevron-right-rectangle-filled': { 0: 4.5 },
  'chevron-up-rectangle-filled': { 0: 4.5 },
  'activity-filled': { 0: 3.5, 1: 3.5 },
  'chart-bar-filled': { 0: 1 },
  'chart-column-filled': { 0: 1 },
  'chart-combo-filled': { 0: 1 },
  'chart-draw-io-filled': { 0: 0.9 },
  'chart-line-board-filled': { 0: 0.9 },
  'chart-stacked-filled': { 0: 1 },
  'tree-square-dot-filled': { 0: 1 },
  'tree-square-dot-vertical-filled': { 0: 1 },
  'table-add-filled': { 0: 4.5 },
  'table-filled': { 0: 4.5 },
  'table-split-filled': { 0: 4.5 },
  'view-gantt-filled': { 0: 4.5 },
  'view-image-filled': { 0: 4.5 },
  'view-organization-filled': { 0: 4.5 },
  'chat-off-filled': { 0: 2.25, 1: 1.5 },
  'questionnaire-double-filled': { 1: 0.8 },
  'button-filled': { 0: 3.5 },
  'calendar-filled': { 0: 1.6, 1: 4.5 },
  'card-filled': { 0: 1.8 },
  'component-checkbox-filled': { 0: 0.8, 1: 3 },
  'component-grid-filled': { 0: 1.8 },
  'form-filled': { 0: 1.8, 1: 3.5 },
  'image-carousel-filled': { 4: 4.5 },
  'page-tab-filled': { 0: 2.25, 1: 0.8 },
  'table-2-filled': { 0: 1.6, 1: 1.6, 2: 1.6, 3: 1.6, 4: 1.6, 5: 1.6 },
  'tag-state-filled': { 3: 4.5 },
  'brush-filled': { 0: 2.25, 1: 1 },
  'fill-color-filled': { 0: 1 },
  'ink-filled': { 0: 1.8 },
  'layers-filled': { 0: 0.75 },
  'pen-ball-filled': { 0: 1 },
  'pen-fluorescence-filled': { 0: 0.8 },
  'pen-quill-filled': { 0: 1.5 },
  'slice-filled': { 0: 1 },
  'root-list-filled': { 0: 4.5 },
  'table-1-filled': { 0: 1.8 },
  'textbox-filled': { 0: 4.5 },
  'transform-1-filled': { 0: 0.8 },
  'bug-filled': { 1: 1.8, 2: 1.8 },
  'flowchart-filled': { 0: 0.65 },
  'git-repository-commits-filled': { 0: 1.8 },
  'git-repository-filled': { 0: 1.8 },
  'git-repository-private-filled': { 0: 2.25 },
  'terminal-rectangle-filled': { 0: 4.5 },
  'terminal-window-filled': { 0: 2.2, 1: 4.5 },
  'airplay-wave-filled': { 0: 3.5 },
  'automation-filled': { 0: 0.9, 2: 4.5 },
  'battery-add-filled': { 0: 1.05 },
  'battery-charging-filled': { 1: 2.5, 2: 2.5, 3: 0.8 },
  'battery-filled': { 0: 2.5 },
  'battery-low-filled': { 0: 2.5, 1: 0.8 },
  'camera-off-filled': { 0: 1, 1: 1 },
  'cpu-filled': { 1: 1.65 },
  'desktop-1-filled': { 0: 4.5, 1: 1.3 },
  'desktop-filled': { 0: 4.5 },
  'device-filled': { 0: 2, 2: 2.25 },
  'flashlight-filled': { 0: 1.25, 1: 1.05 },
  'hard-drive-filled': { 0: 1.8 },
  'hotspot-wave-filled': { 1: 0.8 },
  'install-filled': { 1: 0.8 },
  'keyboard-filled': { 0: 3.5 },
  'laptop-filled': { 0: 4.5 },
  'mobile-filled': { 0: 4.5 },
  'mobile-vibrate-filled': { 0: 4.5 },
  'mouse-filled': { 0: 1.5, 1: 1.5, 2: 1.5 },
  'phone-locked-filled': { 0: 1.8 },
  'phone-search-filled': { 0: 1.8 },
  'tablet-filled': { 0: 4.5 },
  'router-wave-filled': { 0: 1.2 },
  'save-filled': { 1: 0.8 },
  'tv-1-filled': { 0: 3.5 },
  'tv-2-filled': { 0: 4.5 },
  'tv-filled': { 0: 1.8 },
  'uninstall-filled': { 1: 0.8 },
  'usb-filled': { 0: 0.8 },
  'chinese-rectangle-filled': { 0: 3.5 },
  'english-rectangle-filled': { 0: 3.5 },
  'japanese-rectangle-filled': { 0: 3.5 },
  'korean-rectangle-filled': { 0: 3.5 },
  'clear-filled': { 0: 1.8, 1: 0.8 },
  'clear-formatting-filled': { 0: 0.8 },
  'file-edit-filled': { 0: 1, 1: 1.8 },
  'font-background-filled': { 1: 0.8 },
  'format-painter-filled': { 0: 0.8 },
  'member-filled': { 1: 0.8, 2: 0.8 },
  'merge-cells-filled': { 0: 0.8 },
  'mode-text-filled': { 1: 4.5 },
  'quote-filled': { 0: 1 },
  'seal-filled': { 1: 1.8 },
  'text-drawing-filled': { 0: 3.2, 1: 2.25 }
};
const fileCornerMaxRadius = {
  'bill-filled': { 0: 0.8 },
  'book-open-filled': { 0: 0.8 },
  'book-unknown-filled': { 0: 0.8 },
  'course-filled': { 0: 1.5 },
  'file-copy-filled': { 0: 0.8 },
  'folder-off-filled': { 0: 0.8, 1: 0.8 },
  'media-library-filled': { 0: 0.8, 1: 0.8, 2: 3.5 },
  'task-double-filled': { 0: 0.8, 1: 0.8 },
  'ticket-filled': { 0: 2.1 }
};

const entries = upstreamIcons.map(({ name, keywords }) => {
  const baseName = name.replace(/-filled$/, '');
  const outline = outlineByName.get(baseName);
  if (!outline) throw new Error(`Missing outline label for ${name}`);
  const svg = readFileSync(`${sourceRoot}/svg/${name}.svg`, 'utf8');
  const viewBox = /\bviewBox="([^"]+)"/.exec(svg)?.[1];
  if (!viewBox) throw new Error(`Missing viewBox for ${name}`);
  let body = svg.replace(/^<svg\b[^>]*>\s*/, '').replace(/\s*<\/svg>\s*$/, '')
    .replaceAll('fill="black"', 'fill="currentColor"');
  if (name === 'ai-book-open-filled') {
    // The official page outline bakes in a tiny upper-left curve, leaving the
    // slider no visible page corner to control. Keep the page/spine curves but
    // use a sharp outer page corner as the editable master at radius zero.
    const curvedPageCorner = 'V3.76953C1.22819 3.5947 1.33718 3.50597 1.44141 3.43359C1.50286 3.39092 1.60384 3.32787 1.74902 3.25391C1.9433 3.15497 2.21681 3.03768 2.58301 2.92578C3.3155 2.70198 4.4154 2.5 6 2.5Z';
    if (!body.includes(curvedPageCorner)) throw new Error('Unexpected AI book page contour');
    body = body.replace(curvedPageCorner, 'V2.5H6Z');
  }
  let pathIndex = 0;
  const taggedBody = body.replace(/<path\b/g, (match) => {
    const tagged = adjustablePathIndexes[name]?.includes(pathIndex);
    pathIndex += 1;
    const selectedSubpaths = adjustableSubpathIndexes[name]?.[pathIndex - 1] ?? [0];
    const cornerPoints = pathCornerPoints[name]?.[pathIndex - 1];
    const subpathMaxima = pathSubpathCornerMaxima[name]?.[pathIndex - 1];
    const maxRadius = pathCornerMaxRadius[name]?.[pathIndex - 1]
      ?? fileCornerMaxRadius[name]?.[pathIndex - 1]
      ?? (groupName === 'File' && name.startsWith('task-') && pathIndex === 1 ? 1.6 : undefined)
      ?? (fineCornerIcons.has(name) || progressiveCornerIcons.has(name)
        ? 2.25 : smallCornerIcons.has(name) ? 1.5 : 0);
    return tagged
      ? `<path data-corner-adjustable="outer" data-corner-subpaths="${selectedSubpaths.join(',')}"${maxRadius ? ` data-corner-max="${maxRadius}"` : ''}${progressiveCornerIcons.has(name) ? ' data-corner-progressive="true"' : ''}${cornerPoints ? ` data-corner-points="${cornerPoints}"` : ''}${subpathMaxima ? ` data-corner-subpath-maxima="${subpathMaxima}"` : ''}`
      : match;
  });
  const allKeywords = [...new Set([...outline.keywords, ...keywords, '面性'])];
  return `  { name: ${JSON.stringify(name)}, label: ${JSON.stringify(outline.label)}, keywords: ${JSON.stringify(allKeywords)}, viewBox: ${JSON.stringify(viewBox)}, kind: 'filled', body: ${JSON.stringify(taggedBody)} }`;
});

const header = `import type { TDesignIcon } from './tdesign-icons';\n\n// Source: Tencent TDesign Icons develop @ f08bbf8506c8b2e0f40ba0b34b68fcec321cb440 (MIT).\n// Filled / ${groupName} category, preserving upstream order and semantic geometry.\n// Reviewed outer contours are editable; details and native curves remain fixed.\n`;
writeFileSync(outputFile, `${header}export const ${exportName}: readonly TDesignIcon[] = [\n${entries.join(',\n')}\n];\n`);
console.log(`${exportName}: ${entries.length} official filled icons`);
