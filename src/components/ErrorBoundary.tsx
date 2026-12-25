import { Component, type ReactNode } from 'react'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="p-5 space-y-3 text-[13px] bg-white text-[#1C1C1E]">
        <p className="m-0">This part of UNGEN OS stopped working.</p>
        <button type="button" onClick={() => this.setState({ failed: false })} className="bg-[#0A84FF] text-white rounded-lg px-3.5 py-1.5 text-[12px] font-medium">
          Try again
        </button>
      </div>
    )
  }
}
