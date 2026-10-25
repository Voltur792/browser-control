"""Astra tab icon: a browser window with a voice wave and a pointer, as on the store icon.

Astra 0.2.7 draws only vector tab icons; a PNG embedded through <image> leaves
the tab blank, so this is plain SVG that follows the theme via currentColor.
"""

TAB_ICON_SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" '
    'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M12 18.5H5a2.5 2.5 0 0 1-2.5-2.5V6A2.5 2.5 0 0 1 5 3.5h14A2.5 2.5 0 0 1 21.5 6v5"/>'
    '<path d="M2.5 7.5h19M6.5 11v3M9 10v5M11.5 11v3"/>'
    '<path d="M14.5 12.5l7 2.6-3 1.2 2 3-1.5 1-2-3-2.3 2.2z"/></svg>'
)
