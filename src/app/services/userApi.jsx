import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://store-api.softclub.tj/',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),

  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => ({
        url: 'Product/get-products',
        method: 'GET',
      }),
    }),

		deleteUser: builder.mutation({
			query: (id) => ({
				url: `Product/delete-product?id=${id}`,
				method: "DELETE"
			})
		}),
		
		addProduct: builder.mutation({
			query: (formdata) => ({
				url: "Product/add-product",
				method: "POST",
				body: formdata
			})
		}),

    editProduct: builder.mutation({
      query: (updatedUser) => ({
        url: `Product/update-product?Id=${updatedUser.id}&BrandId=${updatedUser.brandId}&ColorId=${updatedUser.colorId}&ProductName=${updatedUser.productName}&Description=${updatedUser.description}&Quantity=${updatedUser.quantity}&Code=${Math.floor(Math.random() * 10000)}&Price=${updatedUser.price}&HasDiscount=${updatedUser.hasDiscount}&SubCategoryId=${updatedUser.SubcategoryId }`,
        method: "PUT",
        body: updatedUser
      })
    }),

    getColor: builder.query({
      query: () => ({
        url: `https://store-api.softclub.tj/Color/get-colors`,
        method: "GET"
      })
    }),

    getCategory: builder.query({
      query: () => ({
        url: "Category/get-categories",
        method: "GET"
      })
    }),

    addCategory: builder.mutation({
			query: (formdata) => ({
				url: "Category/add-category",
				method: "POST",
				body: formdata
			})
		}),

    editCategory: builder.mutation({
      query: (formdata) => ({
        url: `Category/update-category`,
        method: "PUT",
        body: formdata
      })
    }),

    deleteCategorry: builder.mutation({
      query: (id) => ({
        url: `https://store-api.softclub.tj/Category/delete-category?id=${id}`,
        method: "DELETE"
      })
    }),

    getBrand: builder.query({
      query: () => ({
        url: 'https://store-api.softclub.tj/Brand/get-brands',
        method: "GET"
      })
    }),

    addBrand: builder.mutation({
      query: (name) => ({
        url: `Brand/add-brand?BrandName=${name}`,
        method: "POST",
        body: name
      })
    }),

    deleteBrand: builder.mutation({
      query: (id) => ({
        url: `https://store-api.softclub.tj/Brand/delete-brand?id=${id}`,
        method: "DELETE"
      })
    }),

    editBrand: builder.mutation({
      query: (updatedBrand) => ({
        url: `https://store-api.softclub.tj/Brand/update-brand?Id=${updatedBrand.Id}&BrandName=${updatedBrand.BrandName}`,
        method: "PUT",
        body: updatedBrand
      })
    }),

    getSub: builder.query({
      query: () => ({
        url: "https://store-api.softclub.tj/SubCategory/get-sub-category",
        method: "GET"
      })
    }),

    deleteSub: builder.mutation({
      query: (id) => ({
        url: `https://store-api.softclub.tj/SubCategory/delete-sub-category?id=${id}`,
        method: "DELETE"
      })
    }),

    addSub: builder.mutation({
      query: (newSub) => ({
        url: `SubCategory/add-sub-category?CategoryId=${newSub.CategoryId}&SubCategoryName=${newSub.SubCategoryName}`,
        method: "POST",
        body: newSub
      })
    })
  }),
});

export const { useGetProductsQuery, useDeleteUserMutation, useAddProductMutation, useGetCategoryQuery, useAddCategoryMutation, useGetBrandQuery, useGetSubQuery, useAddBrandMutation, useDeleteBrandMutation, useGetColorQuery, useDeleteCategorryMutation, useDeleteSubMutation, useEditProductMutation, useEditCategoryMutation, useEditBrandMutation, useAddSubMutation } = productApi;