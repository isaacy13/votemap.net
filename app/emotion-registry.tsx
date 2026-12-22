'use client'

import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import { useServerInsertedHTML } from 'next/navigation'
import { useState } from 'react'

function createRegistry() {
    const cache = createCache({ key: 'css' })
    // Keep server styles in the cache instead of rendering <style> tags next to each element
    cache.compat = true

    let pending: { name: string; isGlobal: boolean }[] = []
    const insert = cache.insert
    cache.insert = (selector, serialized, ...rest) => {
        if (cache.inserted[serialized.name] === undefined) {
            pending.push({ name: serialized.name, isGlobal: !selector })
        }
        return insert(selector, serialized, ...rest)
    }

    const flush = () => {
        const styles = pending
        pending = []
        return styles
    }

    return { cache, flush }
}

/**
 * Collects Chakra/Emotion styles into <head> when the page is prerendered. Inline <style> tags
 * in <body> get moved by Emotion before React hydrates, which causes a hydration mismatch.
 */
export function EmotionRegistry({ children }: { children: React.ReactNode }) {
    const [{ cache, flush }] = useState(createRegistry)

    useServerInsertedHTML(() =>
        flush().map(({ name, isGlobal }) => (
            <style
                key={name}
                data-emotion={`${cache.key}${isGlobal ? '-global' : ''} ${name}`}
                dangerouslySetInnerHTML={{ __html: cache.inserted[name] as string }}
            />
        ))
    )

    return <CacheProvider value={cache}>{children}</CacheProvider>
}
