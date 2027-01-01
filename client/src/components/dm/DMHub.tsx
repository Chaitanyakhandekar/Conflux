import { useEffect, useState } from "react"
import DMTopTabs from "./DMTopTabs"
import ConversationSearch from "./ConversationSearch"
import ConversationList from "./ConversationList"
import AddContactModal from "./AddContactModal"
import RequestsList from "./RequestsList"
import useFriendship from "../../hooks/useFriendship"

function DMHub() {
  const [activeTab, setActiveTab] = useState("all")
  const [search, setSearch] = useState("")
  const [showAddContact, setShowAddContact] = useState(false)
  const { getIncomingRequestCount, getIncomingFriendRequests } = useFriendship()


  useEffect(() => {
    if (activeTab === "requests") {
      getIncomingFriendRequests()
    }
  }, [activeTab])

  return (
    <main className="flex-1 flex flex-col min-w-0 bg-[#091223]">
      <DMTopTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddContact={() => setShowAddContact(true)}
      />
      <ConversationSearch value={search} onChange={setSearch} />
      {activeTab === "all" && <ConversationList />}
      {activeTab === "requests" && <RequestsList />}
      <AddContactModal open={showAddContact} onClose={() => setShowAddContact(false)} />
    </main>
  )
}

export default DMHub
