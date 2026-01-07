declare global {
    namespace JSX {

        // CSSProperties
        interface CSSProperties {
            [key: string]: any;

            // Основные свойства
            display?: string;
            position?: string;
            top?: string | number;
            left?: string | number;
            right?: string | number;
            bottom?: string | number;
            width?: string | number;
            height?: string | number;
            minWidth?: string | number;
            minHeight?: string | number;
            maxWidth?: string | number;
            maxHeight?: string | number;
            margin?: string | number;
            padding?: string | number;
            border?: string;
            borderRadius?: string | number;
            color?: string;
            backgroundColor?: string;
            background?: string;
            fontSize?: string | number;
            fontWeight?: string | number;
            fontFamily?: string;
            textAlign?: string;
            lineHeight?: string | number;
            opacity?: string | number;
            visibility?: string;
            overflow?: string;
            cursor?: string;
            zIndex?: string | number;
            flex?: string | number;
            flexDirection?: string;
            justifyContent?: string;
            alignItems?: string;
            flexWrap?: string;
            gap?: string | number;
            gridTemplateColumns?: string;
            gridTemplateRows?: string;
            gridGap?: string | number;
            transform?: string;
            transition?: string;
            animation?: string;

            // SVG специфичные
            fill?: string;
            stroke?: string;
            strokeWidth?: string | number;
            strokeLinecap?: string;
            strokeLinejoin?: string;
            strokeDasharray?: string;
            strokeDashoffset?: string | number;
            clipPath?: string;
            filter?: string;

            // И многие другие...
        }

        // DOMAttributes (DOM события)
        interface DOMAttributes<T> {
            // Clipboard Events
            onCopy?: (event: ClipboardEvent) => void;
            onCopyCapture?: (event: ClipboardEvent) => void;
            onCut?: (event: ClipboardEvent) => void;
            onCutCapture?: (event: ClipboardEvent) => void;
            onPaste?: (event: ClipboardEvent) => void;
            onPasteCapture?: (event: ClipboardEvent) => void;

            // Composition Events
            onCompositionEnd?: (event: CompositionEvent) => void;
            onCompositionEndCapture?: (event: CompositionEvent) => void;
            onCompositionStart?: (event: CompositionEvent) => void;
            onCompositionStartCapture?: (event: CompositionEvent) => void;
            onCompositionUpdate?: (event: CompositionEvent) => void;
            onCompositionUpdateCapture?: (event: CompositionEvent) => void;

            // Focus Events
            onFocus?: (event: FocusEvent) => void;
            onFocusCapture?: (event: FocusEvent) => void;
            onBlur?: (event: FocusEvent) => void;
            onBlurCapture?: (event: FocusEvent) => void;

            // Form Events
            onChange?: (event: Event) => void;
            onChangeCapture?: (event: Event) => void;
            onBeforeInput?: (event: Event) => void;
            onBeforeInputCapture?: (event: Event) => void;
            onInput?: (event: Event) => void;
            onInputCapture?: (event: Event) => void;
            onReset?: (event: Event) => void;
            onResetCapture?: (event: Event) => void;
            onSubmit?: (event: Event) => void;
            onSubmitCapture?: (event: Event) => void;
            onInvalid?: (event: Event) => void;
            onInvalidCapture?: (event: Event) => void;

            // Image Events
            onLoad?: (event: Event) => void;
            onLoadCapture?: (event: Event) => void;
            onError?: (event: Event) => void;
            onErrorCapture?: (event: Event) => void;

            // Keyboard Events
            onKeyDown?: (event: KeyboardEvent) => void;
            onKeyDownCapture?: (event: KeyboardEvent) => void;
            onKeyPress?: (event: KeyboardEvent) => void;
            onKeyPressCapture?: (event: KeyboardEvent) => void;
            onKeyUp?: (event: KeyboardEvent) => void;
            onKeyUpCapture?: (event: KeyboardEvent) => void;

            // Media Events
            onAbort?: (event: Event) => void;
            onAbortCapture?: (event: Event) => void;
            onCanPlay?: (event: Event) => void;
            onCanPlayCapture?: (event: Event) => void;
            onCanPlayThrough?: (event: Event) => void;
            onCanPlayThroughCapture?: (event: Event) => void;
            onDurationChange?: (event: Event) => void;
            onDurationChangeCapture?: (event: Event) => void;
            onEmptied?: (event: Event) => void;
            onEmptiedCapture?: (event: Event) => void;
            onEncrypted?: (event: Event) => void;
            onEncryptedCapture?: (event: Event) => void;
            onEnded?: (event: Event) => void;
            onEndedCapture?: (event: Event) => void;
            onLoadedData?: (event: Event) => void;
            onLoadedDataCapture?: (event: Event) => void;
            onLoadedMetadata?: (event: Event) => void;
            onLoadedMetadataCapture?: (event: Event) => void;
            onLoadStart?: (event: Event) => void;
            onLoadStartCapture?: (event: Event) => void;
            onPause?: (event: Event) => void;
            onPauseCapture?: (event: Event) => void;
            onPlay?: (event: Event) => void;
            onPlayCapture?: (event: Event) => void;
            onPlaying?: (event: Event) => void;
            onPlayingCapture?: (event: Event) => void;
            onProgress?: (event: Event) => void;
            onProgressCapture?: (event: Event) => void;
            onRateChange?: (event: Event) => void;
            onRateChangeCapture?: (event: Event) => void;
            onSeeked?: (event: Event) => void;
            onSeekedCapture?: (event: Event) => void;
            onSeeking?: (event: Event) => void;
            onSeekingCapture?: (event: Event) => void;
            onStalled?: (event: Event) => void;
            onStalledCapture?: (event: Event) => void;
            onSuspend?: (event: Event) => void;
            onSuspendCapture?: (event: Event) => void;
            onTimeUpdate?: (event: Event) => void;
            onTimeUpdateCapture?: (event: Event) => void;
            onVolumeChange?: (event: Event) => void;
            onVolumeChangeCapture?: (event: Event) => void;
            onWaiting?: (event: Event) => void;
            onWaitingCapture?: (event: Event) => void;

            // Mouse Events
            onClick?: (event: MouseEvent) => void;
            onClickCapture?: (event: MouseEvent) => void;
            onContextMenu?: (event: MouseEvent) => void;
            onContextMenuCapture?: (event: MouseEvent) => void;
            onDoubleClick?: (event: MouseEvent) => void;
            onDoubleClickCapture?: (event: MouseEvent) => void;
            onDrag?: (event: DragEvent) => void;
            onDragCapture?: (event: DragEvent) => void;
            onDragEnd?: (event: DragEvent) => void;
            onDragEndCapture?: (event: DragEvent) => void;
            onDragEnter?: (event: DragEvent) => void;
            onDragEnterCapture?: (event: DragEvent) => void;
            onDragExit?: (event: DragEvent) => void;
            onDragExitCapture?: (event: DragEvent) => void;
            onDragLeave?: (event: DragEvent) => void;
            onDragLeaveCapture?: (event: DragEvent) => void;
            onDragOver?: (event: DragEvent) => void;
            onDragOverCapture?: (event: DragEvent) => void;
            onDragStart?: (event: DragEvent) => void;
            onDragStartCapture?: (event: DragEvent) => void;
            onDrop?: (event: DragEvent) => void;
            onDropCapture?: (event: DragEvent) => void;
            onMouseDown?: (event: MouseEvent) => void;
            onMouseDownCapture?: (event: MouseEvent) => void;
            onMouseEnter?: (event: MouseEvent) => void;
            onMouseLeave?: (event: MouseEvent) => void;
            onMouseMove?: (event: MouseEvent) => void;
            onMouseMoveCapture?: (event: MouseEvent) => void;
            onMouseOut?: (event: MouseEvent) => void;
            onMouseOutCapture?: (event: MouseEvent) => void;
            onMouseOver?: (event: MouseEvent) => void;
            onMouseOverCapture?: (event: MouseEvent) => void;
            onMouseUp?: (event: MouseEvent) => void;
            onMouseUpCapture?: (event: MouseEvent) => void;

            // Selection Events
            onSelect?: (event: Event) => void;
            onSelectCapture?: (event: Event) => void;

            // Touch Events
            onTouchCancel?: (event: TouchEvent) => void;
            onTouchCancelCapture?: (event: TouchEvent) => void;
            onTouchEnd?: (event: TouchEvent) => void;
            onTouchEndCapture?: (event: TouchEvent) => void;
            onTouchMove?: (event: TouchEvent) => void;
            onTouchMoveCapture?: (event: TouchEvent) => void;
            onTouchStart?: (event: TouchEvent) => void;
            onTouchStartCapture?: (event: TouchEvent) => void;

            // Pointer Events
            onPointerDown?: (event: PointerEvent) => void;
            onPointerDownCapture?: (event: PointerEvent) => void;
            onPointerMove?: (event: PointerEvent) => void;
            onPointerMoveCapture?: (event: PointerEvent) => void;
            onPointerUp?: (event: PointerEvent) => void;
            onPointerUpCapture?: (event: PointerEvent) => void;
            onPointerCancel?: (event: PointerEvent) => void;
            onPointerCancelCapture?: (event: PointerEvent) => void;
            onPointerEnter?: (event: PointerEvent) => void;
            onPointerLeave?: (event: PointerEvent) => void;
            onPointerOver?: (event: PointerEvent) => void;
            onPointerOverCapture?: (event: PointerEvent) => void;
            onPointerOut?: (event: PointerEvent) => void;
            onPointerOutCapture?: (event: PointerEvent) => void;

            // UI Events
            onScroll?: (event: UIEvent) => void;
            onScrollCapture?: (event: UIEvent) => void;

            // Wheel Events
            onWheel?: (event: WheelEvent) => void;
            onWheelCapture?: (event: WheelEvent) => void;

            // Animation Events
            onAnimationStart?: (event: AnimationEvent) => void;
            onAnimationStartCapture?: (event: AnimationEvent) => void;
            onAnimationEnd?: (event: AnimationEvent) => void;
            onAnimationEndCapture?: (event: AnimationEvent) => void;
            onAnimationIteration?: (event: AnimationEvent) => void;
            onAnimationIterationCapture?: (event: AnimationEvent) => void;

            // Transition Events
            onTransitionEnd?: (event: TransitionEvent) => void;
            onTransitionEndCapture?: (event: TransitionEvent) => void;

            // Другие
            children?: any;
            dangerouslySetInnerHTML?: {
                __html: string;
            };
        }

        // AriaAttributes (ARIA атрибуты для доступности)
        interface AriaAttributes {
            // ARIA Live Regions
            'aria-atomic'?: boolean | 'false' | 'true';
            'aria-busy'?: boolean | 'false' | 'true';
            'aria-live'?: 'off' | 'polite' | 'assertive';
            'aria-relevant'?: 'additions' | 'additions text' | 'all' | 'removals' | 'text';

            // ARIA Relationship
            'aria-activedescendant'?: string;
            'aria-colcount'?: number;
            'aria-colindex'?: number;
            'aria-colspan'?: number;
            'aria-controls'?: string;
            'aria-describedby'?: string;
            'aria-details'?: string;
            'aria-errormessage'?: string;
            'aria-flowto'?: string;
            'aria-labelledby'?: string;
            'aria-owns'?: string;
            'aria-posinset'?: number;
            'aria-rowcount'?: number;
            'aria-rowindex'?: number;
            'aria-rowspan'?: number;

            // ARIA Widget
            'aria-autocomplete'?: 'none' | 'inline' | 'list' | 'both';
            'aria-checked'?: boolean | 'false' | 'mixed' | 'true';
            'aria-disabled'?: boolean | 'false' | 'true';
            'aria-expanded'?: boolean | 'false' | 'true';
            'aria-haspopup'?: boolean | 'false' | 'true' | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';
            'aria-hidden'?: boolean | 'false' | 'true';
            'aria-invalid'?: boolean | 'false' | 'true' | 'grammar' | 'spelling';
            'aria-label'?: string;
            'aria-level'?: number;
            'aria-modal'?: boolean | 'false' | 'true';
            'aria-multiline'?: boolean | 'false' | 'true';
            'aria-multiselectable'?: boolean | 'false' | 'true';
            'aria-orientation'?: 'horizontal' | 'vertical';
            'aria-placeholder'?: string;
            'aria-pressed'?: boolean | 'false' | 'mixed' | 'true';
            'aria-readonly'?: boolean | 'false' | 'true';
            'aria-required'?: boolean | 'false' | 'true';
            'aria-selected'?: boolean | 'false' | 'true';
            'aria-sort'?: 'ascending' | 'descending' | 'none' | 'other';

            // ARIA Drag and Drop
            'aria-dropeffect'?: 'copy' | 'execute' | 'link' | 'move' | 'none' | 'popup';
            'aria-grabbed'?: boolean | 'false' | 'true';

            // ARIA Range
            'aria-valuemax'?: number;
            'aria-valuemin'?: number;
            'aria-valuenow'?: number;
            'aria-valuetext'?: string;

            // ARIA Role
            role?: string;

            // ARIA Current
            'aria-current'?: boolean | 'false' | 'true' | 'page' | 'step' | 'location' | 'date' | 'time';

            // ARIA Description
            'aria-description'?: string;

            // ARIA Keyshortcuts
            'aria-keyshortcuts'?: string;

            // ARIA Roledescription
            'aria-roledescription'?: string;

            // ARIA Braille
            'aria-braillelabel'?: string;
            'aria-brailleroledescription'?: string;
        }

        interface SVGAttributes<T> extends AriaAttributes, DOMAttributes<T> {
            // Презентационные атрибуты
            className?: string;
            style?: string | CSSProperties;
            id?: string;

            // Общие атрибуты
            width?: string | number;
            height?: string | number;
            viewBox?: string;
            fill?: string;
            stroke?: string;
            strokeWidth?: string | number;
            opacity?: string | number;
            transform?: string;

            // События
            onClick?: (event: MouseEvent) => void;
            onMouseEnter?: (event: MouseEvent) => void;
            onMouseLeave?: (event: MouseEvent) => void;
            // ... другие события
        }

        // Интерфейс для специфичных SVG элементов
        interface SVGSVGElementAttributes extends SVGAttributes<SVGSVGElement> {
            xmlns?: string;
            version?: string;
        }

        interface SVGCircleElementAttributes extends SVGAttributes<SVGCircleElement> {
            cx?: string | number;
            cy?: string | number;
            r?: string | number;
        }

        interface SVGRectElementAttributes extends SVGAttributes<SVGRectElement> {
            x?: string | number;
            y?: string | number;
            rx?: string | number;
            ry?: string | number;
        }

        interface SVGPathElementAttributes extends SVGAttributes<SVGPathElement> {
            d?: string;
        }

        // SVGLineElement атрибуты
        interface SVGLineElementAttributes<T> extends SVGAttributes<T> {
            x1?: string | number;
            y1?: string | number;
            x2?: string | number;
            y2?: string | number;
            pathLength?: string | number;
            markerStart?: string;
            markerMid?: string;
            markerEnd?: string;
        }

        // SVGTextElement атрибуты
        interface SVGTextElementAttributes<T> extends SVGAttributes<T> {
            x?: string | number;
            y?: string | number;
            dx?: string | number;
            dy?: string | number;
            rotate?: string;
            textLength?: string | number;
            lengthAdjust?: 'spacing' | 'spacingAndGlyphs';
            textAnchor?: 'start' | 'middle' | 'end';
            dominantBaseline?: 'auto' | 'text-bottom' | 'alphabetic' | 'ideographic' |
                'middle' | 'central' | 'mathematical' | 'hanging' |
                'text-top' | 'baseline';
            alignmentBaseline?: 'auto' | 'baseline' | 'before-edge' | 'text-before-edge' |
                'middle' | 'central' | 'after-edge' | 'text-after-edge' |
                'ideographic' | 'alphabetic' | 'hanging' | 'mathematical' |
                'top' | 'center' | 'bottom';
            baselineShift?: string | number;
            fontFamily?: string;
            fontSize?: string | number;
            fontSizeAdjust?: string | number;
            fontStretch?: 'normal' | 'wider' | 'narrower' | 'ultra-condensed' |
                'extra-condensed' | 'condensed' | 'semi-condensed' |
                'semi-expanded' | 'expanded' | 'extra-expanded' | 'ultra-expanded';
            fontStyle?: 'normal' | 'italic' | 'oblique';
            fontVariant?: 'normal' | 'small-caps';
            fontWeight?: 'normal' | 'bold' | 'bolder' | 'lighter' | '100' | '200' |
                '300' | '400' | '500' | '600' | '700' | '800' | '900';
            letterSpacing?: string | number;
            textDecoration?: 'none' | 'underline' | 'overline' | 'line-through' | 'blink';
            wordSpacing?: string | number;
            writingMode?: 'horizontal-tb' | 'vertical-rl' | 'vertical-lr';
            glyphOrientationVertical?: string;
            glyphOrientationHorizontal?: string;
            kerning?: string | number;
        }

        // Обновляем общий тип SVGProps для включения новых типов
        type SVGProps<T> = T extends SVGSVGElement ? SVGSVGElementAttributes :
            T extends SVGCircleElement ? SVGCircleElementAttributes :
                T extends SVGRectElement ? SVGRectElementAttributes :
                    T extends SVGPathElement ? SVGPathElementAttributes :
                        T extends SVGLineElement ? SVGLineElementAttributes<T> :
                            T extends SVGTextElement ? SVGTextElementAttributes<T> :
                                T extends SVGGElement ? SVGAttributes<T> :
                                    T extends SVGPolygonElement ? SVGAttributes<T> :
                                        T extends SVGPolylineElement ? SVGAttributes<T> :
                                            T extends SVGEllipseElement ? SVGAttributes<T> :
                                                T extends SVGDefsElement ? SVGAttributes<T> :
                                                    T extends SVGUseElement ? SVGAttributes<T> :
                                                        T extends SVGSymbolElement ? SVGAttributes<T> :
                                                            T extends SVGImageElement ? SVGAttributes<T> :
                                                                SVGAttributes<T>;

        // Base props common to most elements
        interface BaseHTMLAttributes {
            key?: string | number | null;
            class?: string;
            className?: string;
            style?: Record<string, string | number>;
            id?: string;
            title?: string;
            lang?: string;
            tabIndex?: number;
            role?: string; // ARIA

            // Event Handlers
            onClick?: (event: MouseEvent) => void;
            onChange?: (event: Event) => void;
            onSubmit?: (event: Event) => void;
            onInput?: (event: InputEvent) => void;
            onFocus?: (event: FocusEvent) => void;
            onBlur?: (event: FocusEvent) => void;
            onKeyDown?: (event: KeyboardEvent) => void;
            onKeyUp?: (event: KeyboardEvent) => void;
            onKeyPress?: (event: KeyboardEvent) => void;
            onMouseDown?: (event: MouseEvent) => void;
            onMouseUp?: (event: MouseEvent) => void;
            onMouseEnter?: (event: MouseEvent) => void;
            onMouseLeave?: (event: MouseEvent) => void;
            onTouchStart?: (event: TouchEvent) => void;
            onTouchEnd?: (event: TouchEvent) => void;
            onTouchMove?: (event: TouchEvent) => void;

            // Data attributes
            [key: `data-${string}`]: any;

            // Allow any other string-based attribute as a fallback
            [key: string]: any;
        }

        // ValueType - тип для значений input
        type ValueType = string | number | string[] | boolean | Date | File | FileList | null | undefined;

        interface IntrinsicElements {
            // Core Elements
            div: BaseHTMLAttributes;
            span: BaseHTMLAttributes;
            p: BaseHTMLAttributes;
            i: BaseHTMLAttributes;
            b: BaseHTMLAttributes;
            strong: BaseHTMLAttributes;
            em: BaseHTMLAttributes;
            small: BaseHTMLAttributes;
            sub: BaseHTMLAttributes;
            sup: BaseHTMLAttributes;
            br: BaseHTMLAttributes;
            hr: BaseHTMLAttributes;

            // Headings
            h1: BaseHTMLAttributes;
            h2: BaseHTMLAttributes;
            h3: BaseHTMLAttributes;
            h4: BaseHTMLAttributes;
            h5: BaseHTMLAttributes;
            h6: BaseHTMLAttributes;

            // Links and Media
            a: BaseHTMLAttributes & {
                href?: string;
                target?: string;
                rel?: string;
                download?: boolean | string;
            };
            img: BaseHTMLAttributes & {
                src?: string;
                alt?: string;
                width?: string | number;
                height?: string | number;
                loading?: 'eager' | 'lazy';
            };

            video: BaseHTMLAttributes & {
                src?: string;
                alt?: string;
                width?: string | number;
                height?: string | number;
                loading?: 'eager' | 'lazy';
                autoplay?: boolean;
                loop?: boolean;
                muted?: boolean;
                playsInline?: boolean;
                controls?: boolean;
                poster?: string;
            };

            // Lists
            ul: BaseHTMLAttributes;
            ol: BaseHTMLAttributes & {
                start?: number;
                type?: '1' | 'a' | 'A' | 'i' | 'I';
                reversed?: boolean;
            };
            li: BaseHTMLAttributes & {
                value?: number;
            };

            // Forms
            form: BaseHTMLAttributes & {
                action?: string;
                method?: 'GET' | 'POST';
                encType?: string;
                target?: string;
                noValidate?: boolean;
            };

            input: BaseHTMLAttributes & {
                type?: string;
                value?: ValueType;
                checked?: boolean;
                placeholder?: string;
                disabled?: boolean;
                name?: string;
                required?: boolean;
                readOnly?: boolean;
                min?: string | number;
                max?: string | number;
                step?: string | number;
                multiple?: boolean;
                pattern?: string;
                accept?: string;
            };
            button: BaseHTMLAttributes & {
                type?: 'button' | 'submit' | 'reset';
                disabled?: boolean;
                name?: string;
                value?: string;
            };
            label: BaseHTMLAttributes & {
                htmlFor?: string;
            };
            textarea: BaseHTMLAttributes & {
                value?: string | number | readonly string[];
                placeholder?: string;
                disabled?: boolean;
                name?: string;
                required?: boolean;
                readOnly?: boolean;
                rows?: number;
                cols?: number;
                wrap?: 'hard' | 'soft' | 'off';
            };
            select: BaseHTMLAttributes & {
                value?: string | number | readonly string[];
                disabled?: boolean;
                name?: string;
                required?: boolean;
                multiple?: boolean;
                size?: number;
            };
            option: BaseHTMLAttributes & {
                value?: string | number;
                disabled?: boolean;
                selected?: boolean;
                label?: string;
            };
            optgroup: BaseHTMLAttributes & {
                label?: string;
                disabled?: boolean;
            };
            fieldset: BaseHTMLAttributes & {
                disabled?: boolean;
                name?: string;
            };
            legend: BaseHTMLAttributes;

            // Tables
            table: BaseHTMLAttributes;
            caption: BaseHTMLAttributes;
            thead: BaseHTMLAttributes;
            tbody: BaseHTMLAttributes;
            tfoot: BaseHTMLAttributes;
            tr: BaseHTMLAttributes;
            th: BaseHTMLAttributes & {
                scope?: 'col' | 'row' | 'colgroup' | 'rowgroup';
                colSpan?: number;
                rowSpan?: number;
            };
            td: BaseHTMLAttributes & {
                colSpan?: number;
                rowSpan?: number;
            };
            colgroup: BaseHTMLAttributes;
            col: BaseHTMLAttributes & {
                span?: number;
            };

            // Semantic/Layout Elements
            header: BaseHTMLAttributes;
            footer: BaseHTMLAttributes;
            main: BaseHTMLAttributes;
            nav: BaseHTMLAttributes;
            section: BaseHTMLAttributes;
            article: BaseHTMLAttributes;
            aside: BaseHTMLAttributes;
            address: BaseHTMLAttributes;
            figure: BaseHTMLAttributes;
            figcaption: BaseHTMLAttributes;

            // Details & Dialog
            details: BaseHTMLAttributes & {
                open?: boolean;
            };
            summary: BaseHTMLAttributes;
            dialog: BaseHTMLAttributes & {
                open?: boolean;
            };

            // Other
            blockquote: BaseHTMLAttributes & {
                cite?: string;
            };
            pre: BaseHTMLAttributes;
            code: BaseHTMLAttributes;

            // SVG
            svg: SVGProps<SVGSVGElement>;

            animate: SVGProps<SVGElement>;
            animateMotion: SVGProps<SVGElement>;
            animateTransform: SVGProps<SVGElement>;
            circle: SVGProps<SVGCircleElement>;
            clipPath: SVGProps<SVGClipPathElement>;
            defs: SVGProps<SVGDefsElement>;
            desc: SVGProps<SVGDescElement>;
            ellipse: SVGProps<SVGEllipseElement>;
            feBlend: SVGProps<SVGFEBlendElement>;
            feColorMatrix: SVGProps<SVGFEColorMatrixElement>;
            feComponentTransfer: SVGProps<SVGFEComponentTransferElement>;
            feComposite: SVGProps<SVGFECompositeElement>;
            feConvolveMatrix: SVGProps<SVGFEConvolveMatrixElement>;
            feDiffuseLighting: SVGProps<SVGFEDiffuseLightingElement>;
            feDisplacementMap: SVGProps<SVGFEDisplacementMapElement>;
            feDistantLight: SVGProps<SVGFEDistantLightElement>;
            feDropShadow: SVGProps<SVGFEDropShadowElement>;
            feFlood: SVGProps<SVGFEFloodElement>;
            feFuncA: SVGProps<SVGFEFuncAElement>;
            feFuncB: SVGProps<SVGFEFuncBElement>;
            feFuncG: SVGProps<SVGFEFuncGElement>;
            feFuncR: SVGProps<SVGFEFuncRElement>;
            feGaussianBlur: SVGProps<SVGFEGaussianBlurElement>;
            feImage: SVGProps<SVGFEImageElement>;
            feMerge: SVGProps<SVGFEMergeElement>;
            feMergeNode: SVGProps<SVGFEMergeNodeElement>;
            feMorphology: SVGProps<SVGFEMorphologyElement>;
            feOffset: SVGProps<SVGFEOffsetElement>;
            fePointLight: SVGProps<SVGFEPointLightElement>;
            feSpecularLighting: SVGProps<SVGFESpecularLightingElement>;
            feSpotLight: SVGProps<SVGFESpotLightElement>;
            feTile: SVGProps<SVGFETileElement>;
            feTurbulence: SVGProps<SVGFETurbulenceElement>;
            filter: SVGProps<SVGFilterElement>;
            foreignObject: SVGProps<SVGForeignObjectElement>;
            g: SVGProps<SVGGElement>;
            image: SVGProps<SVGImageElement>;
            line: SVGLineElementAttributes<SVGLineElement>;
            linearGradient: SVGProps<SVGLinearGradientElement>;
            marker: SVGProps<SVGMarkerElement>;
            mask: SVGProps<SVGMaskElement>;
            metadata: SVGProps<SVGMetadataElement>;
            mpath: SVGProps<SVGElement>;
            path: SVGProps<SVGPathElement>;
            pattern: SVGProps<SVGPatternElement>;
            polygon: SVGProps<SVGPolygonElement>;
            polyline: SVGProps<SVGPolylineElement>;
            radialGradient: SVGProps<SVGRadialGradientElement>;
            rect: SVGProps<SVGRectElement>;
            stop: SVGProps<SVGStopElement>;
            switch: SVGProps<SVGSwitchElement>;
            symbol: SVGProps<SVGSymbolElement>;
            text: SVGTextElementAttributes<SVGTextElement>;
            textPath: SVGProps<SVGTextPathElement>;
            tspan: SVGProps<SVGTSpanElement>;
            use: SVGProps<SVGUseElement>;
            view: SVGProps<SVGViewElement>;
        }

        // --- Explicit Definitions for Component Props and Children ---

        /**
         * Defines the property name used for passing attributes to components.
         * TypeScript uses this to know where to type-check the props object.
         */
        interface ElementAttributesProperty {
            props: {}; // The name 'props' is conventional. Type {} is a placeholder.
        }

        /**
         * Defines the property name used for passing children to components.
         * TypeScript uses this to know where children are placed within the props object.
         */
        interface ElementChildrenAttribute {
            children: {}; // The name 'children' is conventional. Type {} is a placeholder.
        }

        // --- End Explicit Definitions ---
    }
}

export {};
