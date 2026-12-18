import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
)

// 1. CREATE (Slide 20)
async function insertStudent() {
  const { data, error } = await supabase
    .from('students')
    .insert([
      { name: 'Andi', major: 'Informatika', gpa: 3.8 },
      { name: 'Budi', major: 'Sistem Informasi', gpa: 3.6 },
    ])
    .select()

  if (error) console.error('Insert error:', error)
  else console.log('Data inserted:', data)
}

// 2. READ (Slide 21)
async function getStudents() {
  const { data, error } = await supabase
    .from('students')
    .select('*')

  if (error) console.error('Read error:', error)
  else console.log('Students:', data)
}

// 3. UPDATE (Slide 22)
async function updateStudent() {
  const { data, error } = await supabase
    .from('students')
    .update({ gpa: 3.9 })
    .eq('name', 'Andi')

  if (error) console.error('Update error:', error)
  else console.log('Updated:', data)
}

// 4. DELETE (Slide 23)
async function deleteStudent() {
  const { data, error } = await supabase
    .from('students')
    .delete()
    .eq('name', 'Budi')

  if (error) console.error('Delete error:', error)
  else console.log('Deleted:', data)
}

// 5. SORT & FILTER (Slide 24)
async function sortAndFilterStudents() {
  // Sort: GPA > 3.7, urutkan dari terbesar
  const { data: sortedData, error: sortError } = await supabase
    .from('students')
    .select('*')
    .gt('gpa', 3.7)
    .order('gpa', { ascending: false })

  if (sortError) console.error('Sort error:', sortError)
  else console.log('Sorted (GPA > 3.7):', sortedData)

  // Filter: cari 1 data yang namanya Andi
  const { data: filteredData, error: filterError } = await supabase
    .from('students')
    .select('*')
    .eq('name', 'Andi')
    .single()

  if (filterError) console.error('Filter error:', filterError)
  else console.log('Filtered (Andi):', filteredData)
}

// jalanin 1 persatu, hapus // di baris yang mau dites
// await insertStudent()
// await getStudents()
// await updateStudent()
// await deleteStudent()
// await sortAndFilterStudents()