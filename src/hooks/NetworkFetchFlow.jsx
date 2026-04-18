import React, { useReducer, useEffect, useRef } from 'react'

// ---------------------------------------------------------------------------
// State machine
// ---------------------------------------------------------------------------
const STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  ERROR: 'error',
  SUCCESS: 'success',
}

const initialState = {
  phase: STATES.IDLE,
  data: null,
  errorMessage: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...initialState, phase: STATES.LOADING }
    case 'FETCH_SUCCESS':
      return { phase: STATES.SUCCESS, data: action.payload, errorMessage: null }
    case 'FETCH_ERROR':
      return { phase: STATES.ERROR, data: null, errorMessage: action.payload }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

// ---------------------------------------------------------------------------
// Simulated network call — swap this with your real API fetch
// ---------------------------------------------------------------------------
function simulateFetch(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Service unavailable. Please contact support or try again later.'))
      } else {
        resolve({ userId: 42, name: 'Jane Smith', role: 'Admin' })
      }
    }, 1800)
  })
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
const NetworkFetchFlow = () => {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Ref to the hard-stop heading — focus moves here when the error appears
  const errorHeadingRef = useRef(null)

  // Ref to the "next page" heading — focus moves here on success
  const successHeadingRef = useRef(null)

  // Shift focus to the error heading the moment the hard-stop appears
  useEffect(() => {
    if (state.phase === STATES.ERROR && errorHeadingRef.current) {
      errorHeadingRef.current.focus()
    }
  }, [state.phase])

  // Shift focus to the success heading when we land on the next page
  useEffect(() => {
    if (state.phase === STATES.SUCCESS && successHeadingRef.current) {
      successHeadingRef.current.focus()
    }
  }, [state.phase])

  // -------------------------------------------------------------------------
  // Trigger the network call
  // -------------------------------------------------------------------------
  const handleFetch = async (shouldFail) => {
    dispatch({ type: 'FETCH_START' })
    try {
      const data = await simulateFetch(shouldFail)
      dispatch({ type: 'FETCH_SUCCESS', payload: data })
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message })
    }
  }

  // -------------------------------------------------------------------------
  // Render helpers
  // -------------------------------------------------------------------------

  // Visually-hidden live region announces loading state to screen readers
  // immediately when the spinner appears — without moving focus.
  const LoadingAnnouncer = () => (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      style={srOnly}
    >
      Loading, please wait.
    </div>
  )

  const Spinner = () => (
    <div style={styles.spinnerWrapper} aria-hidden="true">
      <div style={styles.spinner} />
    </div>
  )

  // -------------------------------------------------------------------------
  // Phase: IDLE
  // -------------------------------------------------------------------------
  if (state.phase === STATES.IDLE) {
    return (
      <main style={styles.page}>
        <h1 style={styles.pageTitle}>Data Load Demo</h1>
        <p style={styles.description}>
          Choose an option below to simulate a network request.
        </p>
        <div style={styles.buttonGroup}>
          <button
            style={{ ...styles.btn, ...styles.btnPrimary }}
            onClick={() => handleFetch(false)}
          >
            Load data (success)
          </button>
          <button
            style={{ ...styles.btn, ...styles.btnDanger }}
            onClick={() => handleFetch(true)}
          >
            Load data (simulate failure)
          </button>
        </div>
      </main>
    )
  }

  // -------------------------------------------------------------------------
  // Phase: LOADING
  // -------------------------------------------------------------------------
  if (state.phase === STATES.LOADING) {
    return (
      <main style={styles.page}>
        {/*
          aria-live="polite" + role="status" announces "Loading, please wait."
          to screen readers without stealing focus from whatever has it.
          The spinner itself is aria-hidden so it isn't read as repeated noise.
        */}
        <LoadingAnnouncer />
        <div style={styles.centeredContent}>
          <Spinner />
          <p style={styles.loadingText} aria-hidden="true">
            Loading, please wait…
          </p>
        </div>
      </main>
    )
  }

  // -------------------------------------------------------------------------
  // Phase: ERROR — hard stop
  // -------------------------------------------------------------------------
  if (state.phase === STATES.ERROR) {
    return (
      <main style={styles.page}>
        {/*
          role="alert" + aria-live="assertive":
          - Interrupts the screen reader immediately (assertive) so the user
            hears the error even if they were mid-announcement of the spinner.
          - role="alert" implies aria-live="assertive" and aria-atomic="true",
            meaning the entire region is read as one unit.

          tabIndex={-1} + ref + useEffect:
          - Programmatically moves keyboard focus to the heading so sighted
            keyboard users AND screen reader users land directly on the error.
          - tabIndex={-1} makes a non-interactive element focusable by script
            without inserting it into the natural tab order.
        */}
        <div role="alert" aria-live="assertive" style={styles.hardStop}>
          <h1
            ref={errorHeadingRef}
            tabIndex={-1}
            style={styles.errorHeading}
          >
            We're sorry — something went wrong
          </h1>
          <p style={styles.errorBody}>{state.errorMessage}</p>
          <button
            style={{ ...styles.btn, ...styles.btnSecondary }}
            onClick={() => dispatch({ type: 'RESET' })}
          >
            Back to start
          </button>
        </div>
      </main>
    )
  }

  // -------------------------------------------------------------------------
  // Phase: SUCCESS — next page
  // -------------------------------------------------------------------------
  if (state.phase === STATES.SUCCESS) {
    return (
      <main style={styles.page}>
        {/*
          role="status" with aria-live="polite" announces the success softly
          without interrupting. Focus is also moved to the heading via useEffect
          so both keyboard and screen reader users land in the right place.
        */}
        <div role="status" aria-live="polite" style={srOnly}>
          Data loaded successfully.
        </div>
        <div style={styles.successCard}>
          <h1
            ref={successHeadingRef}
            tabIndex={-1}
            style={styles.successHeading}
          >
            Welcome, {state.data?.name}
          </h1>
          <dl style={styles.dataList}>
            <div style={styles.dataRow}>
              <dt style={styles.dt}>User ID</dt>
              <dd style={styles.dd}>{state.data?.userId}</dd>
            </div>
            <div style={styles.dataRow}>
              <dt style={styles.dt}>Role</dt>
              <dd style={styles.dd}>{state.data?.role}</dd>
            </div>
          </dl>
          <button
            style={{ ...styles.btn, ...styles.btnSecondary }}
            onClick={() => dispatch({ type: 'RESET' })}
          >
            Start over
          </button>
        </div>
      </main>
    )
  }

  return null
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

/** Visually hidden but accessible to screen readers */
const srOnly = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
  whiteSpace: 'nowrap',
  border: 0,
}

const styles = {
  page: {
    fontFamily: 'system-ui, sans-serif',
    maxWidth: '600px',
    margin: '60px auto',
    padding: '0 24px',
  },
  pageTitle: {
    fontSize: '1.75rem',
    marginBottom: '12px',
  },
  description: {
    color: '#555',
    marginBottom: '28px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  btn: {
    padding: '10px 20px',
    fontSize: '1rem',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
  },
  btnPrimary: {
    background: '#0066cc',
    color: '#fff',
  },
  btnDanger: {
    background: '#c0392b',
    color: '#fff',
  },
  btnSecondary: {
    background: '#444',
    color: '#fff',
    marginTop: '20px',
  },
  centeredContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '80px',
    gap: '20px',
  },
  spinnerWrapper: {
    display: 'flex',
    justifyContent: 'center',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '5px solid #ddd',
    borderTop: '5px solid #0066cc',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  loadingText: {
    color: '#555',
    fontSize: '1rem',
  },
  hardStop: {
    background: '#fff5f5',
    border: '2px solid #c0392b',
    borderRadius: '8px',
    padding: '32px',
    marginTop: '40px',
  },
  errorHeading: {
    fontSize: '1.5rem',
    color: '#c0392b',
    marginTop: 0,
    outline: 'none', // focus ring comes from browser default; remove if custom ring added
  },
  errorBody: {
    color: '#333',
    fontSize: '1rem',
    lineHeight: '1.6',
    marginBottom: '8px',
  },
  successCard: {
    background: '#f0faf4',
    border: '2px solid #27ae60',
    borderRadius: '8px',
    padding: '32px',
    marginTop: '40px',
  },
  successHeading: {
    fontSize: '1.5rem',
    color: '#1e8449',
    marginTop: 0,
    outline: 'none',
  },
  dataList: {
    margin: '20px 0',
    padding: 0,
  },
  dataRow: {
    display: 'flex',
    gap: '12px',
    padding: '8px 0',
    borderBottom: '1px solid #cce5d4',
  },
  dt: {
    fontWeight: '700',
    width: '100px',
    color: '#555',
  },
  dd: {
    margin: 0,
    color: '#111',
  },
}

export default NetworkFetchFlow
