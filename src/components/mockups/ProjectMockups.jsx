import puneMapPreview from '../../assets/pune-map-preview.svg'
import ScaledFrame from './ScaledFrame'

function BrowserChrome({ url }) {
  return (
    <>
      <div className="absolute left-0 top-0 h-[33.868px] w-[780px] bg-[#eef0ee]" />
      <div className="absolute left-[13.34px] top-[13.34px] size-[5.132px] rounded-full bg-[#c1c7c3]" />
      <div className="absolute left-[24.63px] top-[13.34px] size-[5.132px] rounded-full bg-[#c1c7c3]" />
      <div className="absolute left-[35.92px] top-[13.34px] size-[5.132px] rounded-full bg-[#c1c7c3]" />
      <div className="absolute left-[249.39px] top-[8.21px] h-[17.447px] w-[281.211px] rounded-[4.105px] bg-white" />
      <p className="absolute left-1/2 top-[10.26px] -translate-x-1/2 whitespace-nowrap font-mono text-[8.211px] leading-[11.289px] text-[#515a55]">
        {url}
      </p>
      <div className="absolute left-0 top-[32.84px] h-[1.026px] w-[780px] bg-[#dfe3df]" />
    </>
  )
}

const TASKFLOW_ROWS = [
  { task: 'Review release checklist', status: 'In progress', chip: 'bg-[#f4edd8]', checked: false },
  { task: 'Update dashboard filters', status: 'To do', chip: 'bg-[#eff1f3]', checked: false },
  { task: 'Verify multi-tab updates', status: 'Done', chip: 'bg-[#e1ede1]', checked: true },
  { task: 'Review task activity', status: 'To do', chip: 'bg-[#eff1f3]', checked: false },
]

const TASKFLOW_BARS = [
  { day: 'M', left: 571.66, top: 277.11, height: 40.03, color: 'bg-[#a8c0a8]' },
  { day: 'T', left: 604.5, top: 256.58, height: 60.55, color: 'bg-[#a8c0a8]' },
  { day: 'W', left: 637.34, top: 268.89, height: 48.24, color: 'bg-[#a8c0a8]' },
  { day: 'T', left: 670.18, top: 226.82, height: 90.32, color: 'bg-[#4c7957]' },
  { day: 'F', left: 703.03, top: 249.39, height: 67.74, color: 'bg-[#a8c0a8]' },
]

export function TaskFlowMockup() {
  return (
    <ScaledFrame width={780} height={415} className="rounded-[9.237px] border border-[#bcc6c5] bg-white">
      <div aria-hidden="true" className="relative h-[415px] w-[780px] bg-white font-sans">
        <BrowserChrome url="taskflow / workspace" />
        <div className="absolute left-0 top-[33.87px] h-[381.13px] w-[154.97px] bg-[#f0f4ed]" />
        <div className="absolute left-[153.95px] top-[33.87px] h-[381.13px] w-[1.026px] bg-[#dbe2de]" />
        <div className="absolute left-[15.39px] top-[50.29px] size-[20.53px] rounded-[5.13px] bg-[#40644d]" />
        <p className="absolute left-[21.55px] top-[52.34px] whitespace-nowrap text-[11.29px] font-semibold leading-[15.4px] text-white">
          ✓
        </p>
        <p className="absolute left-[44.13px] top-[51.32px] whitespace-nowrap text-[13.34px] font-semibold leading-[18.47px] text-[#17191d]">
          TaskFlow
        </p>
        <p className="absolute left-[17.45px] top-[97.5px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#555f58]">
          WORKSPACE
        </p>
        <div className="absolute left-[11.29px] top-[119.05px] h-[23.61px] w-[131.37px] rounded-[4.11px] bg-[#dfe9db]" />
        {[
          { icon: '▦', label: 'Overview', top: 123.16 },
          { icon: '▤', label: 'All tasks', top: 153.95 },
          { icon: '◷', label: 'Analytics', top: 184.74 },
          { icon: '⚙', label: 'Settings', top: 215.53 },
        ].map((nav) => (
          <div key={nav.label}>
            <p className="absolute left-[20.53px] whitespace-nowrap text-[10.26px] leading-[14.37px] text-[#40644d]" style={{ top: `${nav.top}px` }}>
              {nav.icon}
            </p>
            <p className="absolute left-[39px] whitespace-nowrap text-[10.26px] leading-[14.37px] text-[#17191d]" style={{ top: `${nav.top}px` }}>
              {nav.label}
            </p>
          </div>
        ))}
        <p className="absolute left-[17.45px] top-[383.84px] whitespace-nowrap text-[9.24px] font-semibold leading-[13.34px] text-[#59615f]">
          Personal workspace
        </p>

        <p className="absolute left-[178.58px] top-[56.45px] whitespace-nowrap font-mono text-[9.24px] leading-[13.34px] text-[#535f57]">
          WORKSPACE / OVERVIEW
        </p>
        <p className="absolute left-[178.58px] top-[74.92px] whitespace-nowrap font-display text-[25.66px] font-medium leading-[35.92px] text-[#17191d]">
          Task overview
        </p>
        <p className="absolute left-[178.58px] top-[110.84px] whitespace-nowrap text-[10.26px] leading-[14.37px] text-[#5c6662]">
          Plan tasks and review the status of your work.
        </p>
        <div className="absolute left-[681.47px] top-[76.97px] h-[24.63px] w-[75.95px] rounded-[4.11px] bg-[#40644d]" />
        <p className="absolute left-[691.74px] top-[82.11px] whitespace-nowrap text-[9.24px] font-semibold leading-[13.34px] text-white">
          + New task
        </p>

        <div className="absolute left-[178.58px] top-[146.76px] h-[235.03px] w-[359.21px] rounded-[7.18px] border border-[#dee5df] bg-white" />
        <p className="absolute left-[192.95px] top-[157.03px] whitespace-nowrap text-[13.34px] font-semibold leading-[18.47px] text-[#17191d]">
          Current tasks
        </p>
        <p className="absolute left-[192.95px] top-[190.89px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#596560]">
          TASK
        </p>
        <p className="absolute left-[395.13px] top-[190.89px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#596560]">
          STATUS
        </p>
        {TASKFLOW_ROWS.map((row, idx) => {
          const ruleTop = 209.37 + idx * 34.89
          return (
            <div key={row.task}>
              <div className="absolute left-[192.95px] h-[1.03px] w-[331.5px] bg-[#e9ede9]" style={{ top: `${ruleTop}px` }} />
              <div
                className={`absolute left-[193.97px] size-[9.24px] rounded-[2.05px] border border-[#b8c7ba] ${row.checked ? 'bg-[#65936f]' : 'bg-white'}`}
                style={{ top: `${ruleTop + 10.26}px` }}
              />
              <p className="absolute left-[211.42px] whitespace-nowrap text-[10.26px] leading-[14.37px] text-[#17191d]" style={{ top: `${ruleTop + 8.21}px` }}>
                {row.task}
              </p>
              <div className={`absolute left-[395.13px] h-[16.42px] w-[65.68px] rounded-[9.24px] ${row.chip}`} style={{ top: `${ruleTop + 6.16}px` }} />
              <p className="absolute left-[401.29px] whitespace-nowrap text-[8.21px] leading-[11.29px] text-[#3a4c40]" style={{ top: `${ruleTop + 8.7}px` }}>
                {row.status}
              </p>
            </div>
          )
        })}

        <div className="absolute left-[552.16px] top-[146.76px] h-[235.03px] w-[205.26px] rounded-[7.18px] border border-[#dee5df] bg-[#f8faf6]" />
        <p className="absolute left-[565.5px] top-[157.03px] whitespace-nowrap text-[13.34px] font-semibold leading-[18.47px] text-[#17191d]">
          Activity
        </p>
        <p className="absolute left-[565.5px] top-[181.66px] whitespace-nowrap text-[8.21px] leading-[11.29px] text-[#58665e]">
          Task updates by weekday
        </p>
        {[221.68, 253.5, 285.32, 317.13].map((top) => (
          <div key={top} className="absolute left-[566.53px] h-[1.03px] w-[174.47px] bg-[#e2e9e0]" style={{ top: `${top}px` }} />
        ))}
        {TASKFLOW_BARS.map((bar) => (
          <div key={`${bar.day}-${bar.left}`}>
            <div className={`absolute w-[19.5px] rounded-[3.08px] ${bar.color}`} style={{ left: `${bar.left}px`, top: `${bar.top}px`, height: `${bar.height}px` }} />
            <p className="absolute top-[325.34px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#535f58]" style={{ left: `${bar.left + 5.13}px` }}>
              {bar.day}
            </p>
          </div>
        ))}
        <p className="absolute left-[565.5px] top-[354.08px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#59655b]">
          Illustrative workspace
        </p>
      </div>
    </ScaledFrame>
  )
}

export function DocuMindMockup() {
  return (
    <ScaledFrame width={780} height={415} className="rounded-[9.237px] border border-[#bcc6c5] bg-white">
      <div aria-hidden="true" className="relative h-[415px] w-[780px] bg-white font-sans">
        <BrowserChrome url="documind / library" />
        <div className="absolute left-0 top-[33.87px] h-[381.13px] w-[154.97px] bg-[#f0f3f8]" />
        <div className="absolute left-[153.95px] top-[33.87px] h-[381.13px] w-[1.026px] bg-[#dbe2de]" />
        <div className="absolute left-[15.39px] top-[50.29px] size-[20.53px] rounded-[5.13px] bg-[#435c91]" />
        <p className="absolute left-[21.55px] top-[52.34px] whitespace-nowrap text-[11.29px] font-semibold leading-[15.4px] text-white">
          D
        </p>
        <p className="absolute left-[44.13px] top-[51.32px] whitespace-nowrap text-[13.34px] font-semibold leading-[18.47px] text-[#17191d]">
          DocuMind AI
        </p>
        <p className="absolute left-[17.45px] top-[97.5px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#555f58]">
          DOCUMENTS
        </p>
        <div className="absolute left-[11.29px] top-[149.84px] h-[23.61px] w-[131.37px] rounded-[4.11px] bg-[#dfe7f3]" />
        {[
          { icon: '▦', label: 'Library', top: 123.16 },
          { icon: '▤', label: 'Ask documents', top: 153.95 },
          { icon: '◷', label: 'Recent chats', top: 184.74 },
          { icon: '⚙', label: 'Settings', top: 215.53 },
        ].map((nav) => (
          <div key={nav.label}>
            <p className="absolute left-[20.53px] whitespace-nowrap text-[10.26px] leading-[14.37px] text-[#435c91]" style={{ top: `${nav.top}px` }}>
              {nav.icon}
            </p>
            <p className="absolute left-[39px] whitespace-nowrap text-[10.26px] leading-[14.37px] text-[#17191d]" style={{ top: `${nav.top}px` }}>
              {nav.label}
            </p>
          </div>
        ))}
        <p className="absolute left-[17.45px] top-[383.84px] whitespace-nowrap text-[9.24px] font-semibold leading-[13.34px] text-[#59615f]">
          Research workspace
        </p>

        <p className="absolute left-[175.5px] top-[53.37px] whitespace-nowrap font-mono text-[9.24px] leading-[13.34px] text-[#435c91]">
          DOCUMENT WORKSPACE
        </p>
        <p className="absolute left-[175.5px] top-[70.82px] whitespace-nowrap font-display text-[25.66px] font-medium leading-[35.92px] text-[#17191d]">
          Ask your documents
        </p>

        <div className="absolute left-[175.5px] top-[117px] h-[270.95px] w-[266.84px] rounded-[6.16px] border border-[#e0e5ee] bg-[#f5f7fb]" />
        <p className="absolute left-[187.82px] top-[128.29px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#435c91]">
          SOURCE DOCUMENT
        </p>
        <div className="absolute left-[188.84px] top-[149.84px] h-[225.79px] w-[240.16px] rounded-[3.08px] border border-[#e5e9f0] bg-white" />
        <p className="absolute left-[202.18px] top-[164.21px] whitespace-nowrap font-display text-[16.42px] font-medium leading-[22.58px] text-[#17191d]">
          Research brief
        </p>
        <p className="absolute left-[202.18px] top-[190.89px] whitespace-pre text-[9.24px] font-semibold leading-[13.34px] text-[#4f5c6c]">
          {'01   /   Retrieval and citations'}
        </p>
        <div className="absolute left-[202.18px] top-[214.5px] whitespace-nowrap text-[9.24px] leading-[13.34px] text-[#59646d]">
          <p>Answers should make it easy to verify</p>
          <p>where a claim came from.</p>
        </div>
        <div className="absolute left-[199.11px] top-[252.47px] h-[40.03px] w-[214.5px] rounded-[3.08px] bg-[#e3ebfa]" />
        <div className="absolute left-[205.26px] top-[257.61px] whitespace-nowrap text-[9.24px] leading-[13.34px] text-[#34476a]">
          <p>Return the document title, page and</p>
          <p>relevant excerpt with each answer.</p>
        </div>
        <p className="absolute left-[203.21px] top-[342.79px] whitespace-pre font-mono text-[8.21px] leading-[11.29px] text-[#5b6573]">
          {'Page 1  /  Sample document'}
        </p>

        <p className="absolute left-[462.87px] top-[123.16px] whitespace-nowrap text-[12.32px] font-semibold leading-[17.45px] text-[#17191d]">
          Conversation
        </p>
        <div className="absolute left-[483.39px] top-[153.95px] h-[40.03px] w-[273px] rounded-[7.18px] bg-[#e4ebf8]" />
        <p className="absolute left-[493.66px] top-[165.24px] whitespace-nowrap text-[10.26px] font-semibold leading-[14.37px] text-[#293a57]">
          What should a useful citation include?
        </p>
        <p className="absolute left-[462.87px] top-[211.42px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#435c91]">
          DOCUMIND AI
        </p>
        <div className="absolute left-[462.87px] top-[230.92px] whitespace-nowrap text-[10.26px] leading-[14.37px] text-[#353f4b]">
          <p>A useful citation includes the source title,</p>
          <p>page number and relevant excerpt, so the</p>
          <p>reader can verify the answer in context.</p>
        </div>
        <div className="absolute left-[462.87px] top-[287.37px] h-[25.66px] w-[274.03px] rounded-[5.13px] border border-[#e0e5ee] bg-[#f1f4f9]" />
        <p className="absolute left-[472.11px] top-[294.55px] whitespace-pre text-[9.24px] font-semibold leading-[13.34px] text-[#435c91]">
          {'01   Research brief  ·  p. 1'}
        </p>
        <div className="absolute left-[462.87px] top-[341.76px] h-[39px] w-[293.53px] rounded-[6.16px] border border-[#cbd5e6] bg-white" />
        <p className="absolute left-[474.16px] top-[354.08px] whitespace-nowrap text-[9.24px] leading-[13.34px] text-[#596775]">
          Ask a follow-up question…
        </p>
        <div className="absolute left-[721.5px] top-[348.95px] h-[24.63px] w-[26.68px] rounded-[4.11px] bg-[#435c91]" />
        <p className="absolute left-[730.74px] top-[352.03px] whitespace-nowrap text-[11.29px] font-semibold leading-[15.4px] text-white">
          ↑
        </p>
      </div>
    </ScaledFrame>
  )
}

const HOSTEL_AREAS = [
  { key: 'K', name: 'Kondhwa', note: 'Near campus', bg: 'bg-[#dddbbd]', top: 196.03 },
  { key: 'B', name: 'Bibwewadi', note: 'Residential area', bg: 'bg-[#e5d3b9]', top: 259.66 },
  { key: 'K', name: 'Katraj', note: 'Near transit', bg: 'bg-[#cbd7c2]', top: 323.29 },
]

const MAP_MARKERS = [
  { name: 'Kondhwa', left: 235.03, top: 122.13 },
  { name: 'Bibwewadi', left: 119.05, top: 105.71 },
  { name: 'Katraj', left: 131.37, top: 205.26 },
]

export function HostelHubMockup() {
  return (
    <ScaledFrame width={780} height={415} className="rounded-[9.237px] border border-[#bcc6c5] bg-white">
      <div aria-hidden="true" className="relative h-[415px] w-[780px] bg-white font-sans">
        <BrowserChrome url="hostelhub / explore" />
        <p className="absolute left-[17.45px] top-[48.24px] whitespace-nowrap font-display text-[18.47px] font-medium leading-[25.66px] text-[#4e432d]">
          HostelHub
        </p>
        <p className="absolute left-[605.53px] top-[55.42px] whitespace-pre font-mono text-[9.24px] leading-[13.34px] text-[#5d5b44]">
          {'EXPLORE  /  PUNE'}
        </p>
        <div className="absolute left-0 top-[79.03px] h-[1.03px] w-[780px] bg-[#e8e5db]" />

        <p className="absolute left-[19.5px] top-[96.47px] whitespace-nowrap font-display text-[20.53px] font-medium leading-[28.74px] text-[#17191d]">
          Find a place to stay
        </p>
        <div className="absolute left-[19.5px] top-[128.29px] h-[31.82px] w-[283.26px] rounded-[5.13px] border border-[#e5e0d4] bg-[#f8f7f2]" />
        <p className="absolute left-[28.74px] top-[137.53px] whitespace-pre text-[10.26px] leading-[14.37px] text-[#625d4d]">
          {'⌕   Search an area in Pune'}
        </p>
        <p className="absolute left-[19.5px] top-[175.5px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#655c4c]">
          BROWSE BY AREA
        </p>
        {HOSTEL_AREAS.map((area) => (
          <div key={area.name}>
            <div
              className="absolute left-[19.5px] h-[54.39px] w-[283.26px] rounded-[6.16px] border border-[#eae5d8] bg-[#fcfbf7]"
              style={{ top: `${area.top}px` }}
            />
            <div
              className={`absolute left-[26.68px] flex h-[36.95px] w-[35.92px] items-center justify-center rounded-[5.13px] text-[11.29px] font-semibold leading-[15.4px] text-[#5c5940] ${area.bg}`}
              style={{ top: `${area.top + 8.21}px` }}
            >
              {area.key}
            </div>
            <p className="absolute left-[71.84px] whitespace-nowrap text-[12.32px] font-semibold leading-[17.45px] text-[#17191d]" style={{ top: `${area.top + 8.21}px` }}>
              {area.name}
            </p>
            <p className="absolute left-[71.84px] whitespace-nowrap text-[9.24px] leading-[13.34px] text-[#665f50]" style={{ top: `${area.top + 27.71}px` }}>
              {area.note}
            </p>
            <p className="absolute left-[276.08px] whitespace-nowrap text-[13.34px] font-semibold leading-[18.47px] text-[#755a35]" style={{ top: `${area.top + 16.42}px` }}>
              ↗
            </p>
          </div>
        ))}
        <p className="absolute left-[19.5px] top-[390px] whitespace-nowrap font-mono text-[8.21px] leading-[11.29px] text-[#655c4c]">
          Illustrative area search
        </p>

        <div className="absolute left-[322.26px] top-[88.26px] h-[313.026px] w-[444.395px] overflow-hidden rounded-[5.13px] bg-[#e9e6d7]">
          <img
            src={puneMapPreview}
            alt=""
            className="absolute left-0 top-0 block max-w-none"
          />
          {MAP_MARKERS.map((marker) => (
            <div key={marker.name}>
              <div
                className="absolute flex size-[15.395px] items-center justify-center rounded-full border border-white bg-[#78583e] text-[10px] font-semibold leading-none text-white"
                style={{ left: `${marker.left}px`, top: `${marker.top}px` }}
              >
                •
              </div>
              <p
                className="absolute whitespace-nowrap text-[9.24px] font-semibold leading-[13.34px] text-[#483f32]"
                style={{ left: `${marker.left + 20.52}px`, top: `${marker.top + 1.03}px` }}
              >
                {marker.name}
              </p>
            </div>
          ))}
          <div className="absolute left-[10.26px] top-[10.26px] flex h-[43.11px] w-[21.55px] flex-col items-center justify-between rounded-[3.08px] border border-[#d4d0be] bg-white py-[2px] text-[11.29px] font-semibold leading-[15.4px] text-[#17191d]">
            <span>+</span>
            <span>−</span>
          </div>
          <p className="absolute left-[321.24px] top-[292.5px] whitespace-pre font-mono text-[8.21px] leading-[11.29px] text-[#514a3b]">
            {'Map preview  /  Pune'}
          </p>
        </div>
      </div>
    </ScaledFrame>
  )
}

export const mockupComponents = {
  taskflow: TaskFlowMockup,
  documind: DocuMindMockup,
  hostelhub: HostelHubMockup,
}

