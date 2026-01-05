import { Categorie, Prestataire } from '../../utils/database'
import Loader from '../../components/ui/Loader'
import { useState } from 'react'
import PrestatairesTable from '../../components/lists/PartenersList'
import usePrestataires from '../../hooks/prestataires/usePrestataires'
import { prestatairesService } from '../../services/prestatairesService'
import useCategories from '../../hooks/categories/useCategories'


interface Props {
  categorie: Categorie['value']
}

function PrestatairesList({ categorie }: Props) {
  const { prestataires, prestatairesLoading, getPrestataires } = usePrestataires({})



  const onStatusChange = async (prestataireId: string, newStatus: Prestataire["statut"]) => {
    const prestataire = await prestatairesService.getPrestataireById(prestataireId)
    await prestatairesService.updatePrestataire(prestataireId, {
      ...prestataire,
      statut: newStatus
    })
    getPrestataires()
  }



  if (prestatairesLoading) return <Loader />

  const prestatairesByLayout = categorie==='all' ? prestataires :
  prestataires.filter((item: Prestataire) => item?.category === categorie)

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Liste des prestataires - {categorie}</h1>

      <PrestatairesTable
       categorie={categorie}
        onStatusChange={onStatusChange}
        prestataires={prestatairesByLayout}
      />
    </div>
  )
}


interface TabItem {
  label: string
  value: Categorie['value']
}

export default function AdminPrestatairesPage() {
  const {categories , categoriesLoading} = useCategories({})
  const tabs: TabItem[] = [
    {
      label: 'Tous',
      value: 'all'
    },
    ...categories
  ]

  const [activeTab, setActiveTab] = useState('all')

  if (categoriesLoading || !categories || categories.length <= 0) {
    return(
      <Loader />
    )
  }

  return (
    <div className="p-4">
      <div className="flex gap-4 mb-6">
        {tabs.map((item) => (
          <button
            key={item.value}
            onClick={() => setActiveTab(item.value)}
            className={`px-4 py-2 rounded ${
              activeTab === item.value ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <PrestatairesList categorie={activeTab} />
    </div>
  )
}

