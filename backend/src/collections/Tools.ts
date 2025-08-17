import type { CollectionConfig } from 'payload'

export const Tools: CollectionConfig = {
  slug: 'tools',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'timeEstimate', 'featuredImage', 'createdAt'],
    group: 'Content',
  },
  access: {
    read: () => true, // Público pode ler
    create: ({ req: { user } }) => Boolean(user), // Apenas usuários logados podem criar
    update: ({ req: { user } }) => Boolean(user), // Apenas usuários logados podem editar
    delete: ({ req: { user } }) => Boolean(user), // Apenas usuários logados podem deletar
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Título da Ferramenta',
      admin: {
        description: 'Nome da ferramenta ou atividade de facilitação',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'URL amigável (será gerado automaticamente a partir do título)',
        position: 'sidebar',
      },
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
      label: 'Descrição e Instruções',
      admin: {
        description: 'Descrição completa da ferramenta e instruções de como aplicá-la',
      },
    },
    {
      name: 'objective',
      type: 'richText',
      required: true,
      label: 'Objetivo',
      admin: {
        description: 'Qual é o objetivo principal desta atividade?',
      },
    },
    {
      name: 'whenToUse',
      type: 'richText',
      required: true,
      label: 'Quando Usar',
      admin: {
        description: 'Em que situações esta ferramenta é mais eficaz?',
      },
    },
    {
      name: 'timeEstimate',
      type: 'select',
      required: true,
      label: 'Tempo Estimado',
      admin: {
        description: 'Tempo aproximado para executar a atividade',
        position: 'sidebar',
      },
      options: [
        {
          label: '5-10 minutos',
          value: '5-10m',
        },
        {
          label: '10-15 minutos',
          value: '10-15m',
        },
        {
          label: '15-30 minutos',
          value: '15-30m',
        },
        {
          label: '30-45 minutos',
          value: '30-45m',
        },
        {
          label: '45-60 minutos',
          value: '45-60m',
        },
        {
          label: '1-2 horas',
          value: '1-2h',
        },
        {
          label: '2+ horas',
          value: '2h+',
        },
      ],
    },
    {
      name: 'featuredImage',
      type: 'relationship',
      relationTo: 'media',
      required: false,
      label: 'Imagem de Destaque',
      admin: {
        description: 'Imagem que será exibida no card da ferramenta',
        position: 'sidebar',
      },
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Publicado',
      defaultValue: false,
      admin: {
        description: 'Marque para tornar esta ferramenta visível no site público',
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        // Gera slug automaticamente se não foi fornecido
        if (data && !data.slug && data.title) {
          data.slug = data.title
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Remove acentos
            .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais
            .replace(/\s+/g, '-') // Substitui espaços por hífens
            .replace(/-+/g, '-') // Remove hífens duplicados
            .trim()
        }
        return data
      },
    ],
  },
}