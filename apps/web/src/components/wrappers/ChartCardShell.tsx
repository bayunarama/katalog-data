import { useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import type * as echarts from 'echarts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface ChartCardShellProps {
  title: string
  children: React.ReactNode
  /** Pass echarts instance ref to enable Download Image */
  chartInstanceRef?: React.MutableRefObject<echarts.ECharts | null>
  /** Data to export as JSON when user clicks Download Data */
  downloadData?: unknown
  /** Base filename (without extension) for downloads */
  downloadFilename?: string
  /** Optional legend row rendered between header and chart */
  legend?: React.ReactNode
  /** Content to render inside the maximized view (defaults to children) */
  maximizeContent?: React.ReactNode
  className?: string
}

function MaximizeOverlay({
  title,
  legend,
  content,
  onClose,
}: {
  title: string
  legend?: React.ReactNode
  content: React.ReactNode
  onClose: () => void
}) {
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex flex-col bg-card">
      {/* Header bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border-primary bg-card shrink-0">
        <span className="text-h5 font-semibold text-font-primary">{title}</span>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center text-font-secondary hover:text-font-primary hover:bg-surface-secondary transition-colors"
          title="Close"
        >
          <i className="ph ph-x" style={{ fontSize: 18 }} />
        </button>
      </div>
      {/* Body */}
      <div className="flex-1 overflow-hidden p-6 flex flex-col gap-4">
        {legend && <div className="shrink-0">{legend}</div>}
        <div className="flex-1 min-h-0 [&>*]:h-full">{content}</div>
      </div>
    </div>,
    document.body,
  )
}

export function ChartCardShell({
  title,
  children,
  chartInstanceRef,
  downloadData,
  downloadFilename = 'chart-data',
  legend,
  maximizeContent,
  className,
}: ChartCardShellProps) {
  const [hovered, setHovered] = useState(false)
  const [maximized, setMaximized] = useState(false)

  const handleDownloadImage = useCallback(() => {
    const instance = chartInstanceRef?.current
    if (!instance) return
    const url = instance.getDataURL({ type: 'png', pixelRatio: 2, backgroundColor: 'transparent' })
    const a = document.createElement('a')
    a.href = url
    a.download = `${downloadFilename}.png`
    a.click()
  }, [chartInstanceRef, downloadFilename])

  const handleDownloadData = useCallback(() => {
    if (downloadData === undefined) return
    const blob = new Blob([JSON.stringify(downloadData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${downloadFilename}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [downloadData, downloadFilename])

  return (
    <>
      <Card
        className={`bg-card border-border-primary rounded-none relative ${className ?? ''}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <CardHeader className="p-5 flex-row items-start justify-between gap-2 space-y-0 border-none pb-0">
          <CardTitle className="text-h5 font-semibold text-font-primary">{title}</CardTitle>

          {/* Hover actions */}
          <div
            className={`flex items-center gap-1 transition-opacity duration-150 ${hovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <button
              type="button"
              onClick={() => setMaximized(true)}
              className="w-7 h-7 flex items-center justify-center text-font-secondary hover:text-font-primary hover:bg-surface-secondary transition-colors cursor-pointer"
              title="Maximize"
            >
              <i className="ph ph-corners-out" style={{ fontSize: 18 }} />
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="w-7 h-7 flex items-center justify-center text-font-secondary hover:text-font-primary hover:bg-surface-secondary transition-colors cursor-pointer"
                  title="More actions"
                >
                  <i className="ph ph-dots-three" style={{ fontSize: 20 }} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-none min-w-40">
                {chartInstanceRef && (
                  <DropdownMenuItem
                    className="gap-2 text-body-sm cursor-pointer"
                    onClick={handleDownloadImage}
                  >
                    <i className="ph ph-image" style={{ fontSize: 15 }} />
                    Download Image
                  </DropdownMenuItem>
                )}
                {downloadData !== undefined && (
                  <DropdownMenuItem
                    className="gap-2 text-body-sm cursor-pointer"
                    onClick={handleDownloadData}
                  >
                    <i className="ph ph-download-simple" style={{ fontSize: 15 }} />
                    Download Data
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>

        <CardContent className="p-5 flex flex-col gap-4">
          {legend && <div>{legend}</div>}
          {children}
        </CardContent>
      </Card>

      {maximized && (
        <MaximizeOverlay
          title={title}
          legend={legend}
          content={maximizeContent ?? children}
          onClose={() => setMaximized(false)}
        />
      )}
    </>
  )
}
