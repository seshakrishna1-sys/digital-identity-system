const DATABASE = 'digital-footprint-mvp'
const STORE = 'documents'

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function withStore(mode, action) {
  const database = await openDatabase()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE, mode)
    const request = action(transaction.objectStore(STORE))
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    transaction.oncomplete = () => database.close()
  })
}

export const listDocuments = () => withStore('readonly', (store) => store.getAll())
export const saveDocument = (document) => withStore('readwrite', (store) => store.put(document))
export const deleteDocument = (id) => withStore('readwrite', (store) => store.delete(id))

