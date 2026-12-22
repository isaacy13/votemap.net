'use client'

import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import { ThemeProvider } from 'next-themes'
import { EmotionRegistry } from './emotion-registry'

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <EmotionRegistry>
            <ChakraProvider value={defaultSystem}>
                <ThemeProvider attribute="class" disableTransitionOnChange>
                    {children}
                </ThemeProvider>
            </ChakraProvider>
        </EmotionRegistry>
    )
}
